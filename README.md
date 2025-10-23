# Prompt-builder

## Core Concept

A browser-based snippet manager where snippets can contain variables that users fill in before copying the final text.

---

Two Main Views:

1. Snippet Management View (Admin/Setup)

Where users create and organize their snippets:

- Snippet List: Shows all saved snippets
  - Name/title for each snippet
  - Preview or description
  - Edit/Delete actions
- Snippet Editor:
  - Text area to write the snippet template
  - Button/mechanism to insert variables into the text (e.g., "Add Variable")
  - Variables appear in the text as markers (like {{name}} or {variable1})
  - Each variable must have:
    - Name
    - [optional] Input type (`short` or `long`)
      - If not specified, defaults to `short`
    - format:
      - only variable name: `{{city}}` (defaults to `short`)
      - name + type: `{{short::city}}`

Example snippet:

```text
Hello {{short::name}},

I hope this email finds you well. I wanted to reach out about {{topic}}.

{{long::message}}

Best regards,
{{sender}}
```

---

1. Usage View (Main Page)

Where users actually use the snippets:

- Snippet Selection: User clicks on a snippet they want to use
- Variable Filling Interface:
  - Shows the snippet with fillable fields for each variable
  - User fills in the values for each variable
  - Tab/Shift+Tab navigation between variables (nice-to-have: single text view where variables are inline and tabbing moves between them)
  - Real-time preview showing the final output
- Copy Button: Copies the filled snippet to clipboard

Workflow:

1. Click "Email Template" snippet
2. Fill: name="John", topic="Project X", message="...", sender="Alice"
3. Preview shows the complete text with variables replaced
4. Click "Copy" → text is in clipboard ready to paste

---

Supporting Features:

Persistence:

- All snippets stored in browser's LocalStorage
- Survives page refreshes
- Per-browser/device (no sync)

Import/Export:

- Export button → downloads JSON file with all snippets
- Import button → uploads JSON file to restore/add snippets
- Useful for backup, sharing, or moving between browsers

---

Key UX Considerations:

1. Variable Input Sizing: The app should be smart about input types:
   - `short` fields (name, email) → single-line input
   - `long` fields (message, description) → textarea
2. Tab Navigation: Ideal UX would be a single textarea showing the template with variables highlighted/editable, and Tab moves cursor to next variable (like VS Code
   snippet navigation)
3. Visual Clarity: Clear distinction between:
   - Template text (fixed)
   - Variables (to be filled)
   - Final output (preview)
