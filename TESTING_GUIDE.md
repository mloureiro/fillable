# Testing Guide

## Quick Start

1. **Install dependencies**: `npm install --legacy-peer-deps`
2. **Start dev server**: `npm run dev`
3. **Open browser**: Navigate to `http://localhost:5173/`

## Test Scenario 1: Create and Use a Simple Snippet

### Steps:
1. Click the "+" button in the sidebar
2. Enter name: "Email Template"
3. Enter template:
```
Hello {{name}},

I wanted to reach out about {{topic}}.

Best regards,
{{sender}}
```
4. Click "Create Snippet"
5. Click on the new snippet in the sidebar
6. Fill in the inline variables:
   - name: "John"
   - topic: "Project X"
   - sender: "Alice"
7. Press Tab to navigate between fields
8. Verify the preview updates in real-time
9. Click "Copy to Clipboard"
10. Paste in a text editor to verify

### Expected Results:
- ✅ Variables appear inline with the text
- ✅ Tab/Shift+Tab navigates between variables
- ✅ Preview updates as you type
- ✅ Copy works correctly

## Test Scenario 2: Long Variables (Textareas)

### Steps:
1. Create a new snippet: "Bug Report"
2. Template:
```
Title: {{title}}

Description:
{{long::description}}

Steps to Reproduce:
{{long::steps}}

Expected: {{short::expected}}
Actual: {{short::actual}}
```
3. Use the snippet and verify:
   - `title`, `expected`, `actual` are single-line inputs
   - `description` and `steps` are multi-line textareas
   - Textareas appear as full-width blocks
   - Tab navigation works through all fields

### Expected Results:
- ✅ Short variables render as inline inputs
- ✅ Long variables render as block textareas
- ✅ Tab navigation works correctly
- ✅ Layout looks good with mixed types

## Test Scenario 3: Edit Existing Snippet

### Steps:
1. Create a snippet
2. Click the edit icon (pencil) on the snippet card
3. Modify the name and template
4. Click "Save Changes"
5. Verify the snippet list updates
6. Select the snippet and verify the new template is used

### Expected Results:
- ✅ Edit modal opens with current values
- ✅ Changes are saved
- ✅ Can use the edited snippet immediately

## Test Scenario 4: Delete Snippet

### Steps:
1. Hover over a snippet card
2. Click the delete icon (trash)
3. Confirm deletion
4. Verify snippet is removed from list

### Expected Results:
- ✅ Confirmation dialog appears
- ✅ Snippet is deleted
- ✅ If selected, main panel shows empty state

## Test Scenario 5: Import/Export

### Steps:
1. Create 2-3 snippets
2. Click "Export" button
3. Verify JSON file downloads
4. Clear all snippets (delete them)
5. Click "Import" button
6. Select the downloaded JSON file
7. Verify snippets are restored

### Expected Results:
- ✅ Export downloads valid JSON
- ✅ Import restores all snippets
- ✅ Alert shows success message

## Test Scenario 6: Persistence

### Steps:
1. Create a few snippets
2. Refresh the page
3. Verify snippets are still there

### Expected Results:
- ✅ Snippets persist across page refreshes
- ✅ localStorage is working correctly

## Test Scenario 7: Empty States

### Steps:
1. Delete all snippets
2. Verify sidebar shows empty state
3. Verify main panel shows empty state

### Expected Results:
- ✅ Clear messaging for no snippets
- ✅ Instructions on how to create first snippet

## Edge Cases to Test

### Variable Parsing:
- `{{name}}` → short input
- `{{short::name}}` → short input
- `{{long::name}}` → textarea
- Multiple same variables → only one input per unique name
- Special characters in variable names

### Tab Navigation:
- Tab from last input → wraps to first
- Shift+Tab from first → wraps to last
- Works with mixed short/long variables

### UI Behavior:
- Long snippet names truncate properly
- Long templates display correctly
- Responsive layout (resize browser)
- Hover states work smoothly

## Performance Check

- No console errors
- Fast rendering
- Smooth Tab navigation
- Instant preview updates

## Definition of Done

All test scenarios pass:
- ✅ Can create snippets
- ✅ Can edit snippets
- ✅ Can delete snippets
- ✅ Inline editing works perfectly
- ✅ Tab navigation is smooth
- ✅ Copy to clipboard works
- ✅ Import/export works
- ✅ Persistence works
- ✅ UI looks modern and polished
- ✅ No console errors
