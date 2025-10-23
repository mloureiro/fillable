# Implementation Plan: Prompt Builder v3

## Critical Success Factors
1. **INLINE EDITING** - Variables must be inline within text, not a separate form
2. **MODERN UI** - Use shadcn/ui (Radix + Tailwind) for clean, modern look
3. **EDIT FUNCTIONALITY** - Must be able to edit existing snippets
4. **TAB NAVIGATION** - Smooth Tab/Shift+Tab between variables

## Tech Stack Decision
- **Framework**: Vite + React + TypeScript
- **UI Library**: shadcn/ui (Radix primitives + Tailwind CSS)
  - WHY: Modern, accessible, customizable, battle-tested
  - Includes: Dialog, Button, Input, Textarea, Card components
- **State**: React hooks + localStorage
- **Styling**: Tailwind CSS (via shadcn/ui setup)

## Architecture

### Data Model
```typescript
interface Variable {
  name: string;
  type: 'short' | 'long'; // short = input, long = textarea
}

interface Snippet {
  id: string;
  name: string;
  template: string; // Raw template with {{var}} syntax
  variables: Variable[]; // Extracted from template
  createdAt: number;
  updatedAt: number;
}
```

### Component Structure
```
App.tsx (main router/state)
├── SnippetList.tsx (sidebar: list all snippets)
├── SnippetEditor.tsx (modal: create/edit template)
├── SnippetUsage.tsx (main: THE CRITICAL COMPONENT)
│   └── InlineEditor.tsx (renders text + inline inputs)
└── ImportExport.tsx (buttons + file handling)
```

## Implementation Phases

### Phase 1: Setup & Infrastructure (15 min)
- [ ] Install dependencies (React, TypeScript, Tailwind, shadcn/ui)
- [ ] Setup shadcn/ui components (Button, Dialog, Input, Textarea, Card)
- [ ] Create types (Snippet, Variable)
- [ ] Create variable parser utility
- [ ] Create localStorage utilities
- [ ] Commit: "Setup project infrastructure with shadcn/ui"

### Phase 2: Core Parsing & Storage (20 min)
- [ ] Implement variable parser (extract {{name}}, {{short::name}}, {{long::desc}})
- [ ] Test parser with edge cases
- [ ] Implement localStorage CRUD operations
- [ ] Create useSnippets hook
- [ ] Commit: "Add variable parsing and storage utilities"

### Phase 3: Inline Editor (THE CRITICAL PART - 45 min)
- [ ] Create SnippetUsage component
- [ ] Parse template into segments [text, variable, text, variable, ...]
- [ ] Render segments with inline inputs/textareas
- [ ] Implement Tab/Shift+Tab navigation with focus management
- [ ] Style inline inputs to look integrated (subtle bg, border)
- [ ] Add real-time preview
- [ ] Add copy to clipboard
- [ ] TEST THOROUGHLY - this is where previous attempts failed
- [ ] Commit: "Implement inline editing with Tab navigation"

### Phase 4: Snippet Management (30 min)
- [ ] Create SnippetList component (sidebar with all snippets)
- [ ] Create SnippetEditor component (dialog for create/edit)
- [ ] Add create/edit/delete functionality
- [ ] Ensure edit loads existing snippet correctly (BUG FIX from v2)
- [ ] Commit: "Add snippet management UI"

### Phase 5: Import/Export (15 min)
- [ ] Add export button (download JSON)
- [ ] Add import button (upload JSON, merge with existing)
- [ ] Test import/export flow
- [ ] Commit: "Add import/export functionality"

### Phase 6: Polish & Testing (30 min)
- [ ] Visual polish (spacing, colors, consistency)
- [ ] Add empty states
- [ ] Add loading states
- [ ] Test complete workflow with example snippet
- [ ] Fix any bugs
- [ ] Commit: "Polish UI and fix remaining bugs"

## Testing Checklist

### Example Test Snippet
```
Hello {{name}},

I wanted to reach out about {{topic}}.

{{long::message}}

Best regards,
{{sender}}
```

### Test Flow
- [ ] Create snippet ✓
- [ ] Edit snippet ✓ (CRITICAL - was broken in v2)
- [ ] Delete snippet ✓
- [ ] Use snippet:
  - [ ] Variables appear inline in text ✓
  - [ ] Tab moves between them ✓
  - [ ] Shift+Tab works ✓
  - [ ] Can fill all variables ✓
  - [ ] Preview updates in real-time ✓
- [ ] Copy result ✓
- [ ] Export snippets ✓
- [ ] Import snippets ✓

### Visual Check
- [ ] Looks modern (not Win 3.11) ✓
- [ ] Buttons consistent sizes ✓
- [ ] Color scheme pleasant ✓
- [ ] Inline editing looks integrated ✓
- [ ] Variables stand out but not jarring ✓

## Key Implementation Details

### Inline Editor Approach
Use **Segment Rendering** (simpler, proven):
1. Parse template: `"Hello {{name}}, about {{topic}}"` → `["Hello ", {var: "name"}, ", about ", {var: "topic"}]`
2. Render: `<span>Hello </span><input /><span>, about </span><input />`
3. Use `display: inline-block` for inputs to flow with text
4. Use `display: block; width: 100%` for textareas (long variables)

### Tab Navigation
1. Assign refs to all inputs/textareas in order
2. On Tab: focus next ref (wrap to first)
3. On Shift+Tab: focus prev ref (wrap to last)
4. Prevent default Tab behavior

### Edit Bug Fix
The bug from v2 was likely:
- SnippetUsage not resetting when snippet changes
- Solution: useEffect with snippet.id as dependency, reset all values

### Styling Variables
```css
/* Inline inputs */
input.variable-input {
  display: inline-block;
  background: rgba(59, 130, 246, 0.08);
  border: 1px solid rgba(59, 130, 246, 0.2);
  border-radius: 4px;
  padding: 2px 8px;
  min-width: 120px;
  transition: all 0.15s;
}

input.variable-input:focus {
  background: rgba(59, 130, 246, 0.12);
  border-color: rgba(59, 130, 246, 0.4);
  outline: none;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

/* Block textareas */
textarea.variable-textarea {
  display: block;
  width: 100%;
  /* similar styling */
}
```

## Commit Message Format
```
<what>

Why: <reasoning for future self>
```

Example:
```
Add inline variable editing with Tab navigation

Why: Core UX requirement is VS Code-style snippet editing where
variables are inline with the text, not in a separate form. This
implementation parses the template into segments and renders inputs
inline using display: inline-block for short fields and block for
long fields.
```

## Definition of Done
- [ ] All test flows pass
- [ ] Visual check passes
- [ ] No console errors
- [ ] App looks modern and polished
- [ ] User says "this looks good"
