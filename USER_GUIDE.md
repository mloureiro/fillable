# Fillable - User Guide

## What is Fillable?

A browser-based snippet manager where snippets can contain variables that you fill in before copying the final text. Perfect for email templates, code snippets, documentation, and any text you reuse frequently with slight variations.

## Key Feature: Inline Editing ✨

Unlike traditional forms, variables appear **inline within your text** - just like VS Code snippet placeholders. Use Tab to jump between variables while keeping the context of your full template visible.

## Getting Started

### 1. Create Your First Snippet

1. Click the **"+"** button in the sidebar
2. Give your snippet a name (e.g., "Email Template")
3. Write your template using variable syntax:
   - `{{name}}` for short text (single line)
   - `{{long::description}}` for long text (multiple lines)
4. Click "Create Snippet"

### Variable Syntax

```
{{variable}}              → Short variable (inline input)
{{short::variable}}       → Short variable (explicit)
{{long::variable}}        → Long variable (textarea block)
```

## Example Templates

### Email Template

```
Hello {{name}},

I hope this email finds you well. I wanted to reach out about {{topic}}.

{{long::message}}

Best regards,
{{sender}}
```

### Meeting Notes

```
Meeting: {{title}}
Date: {{date}}
Attendees: {{attendees}}

Agenda:
{{long::agenda}}

Discussion:
{{long::discussion}}

Action Items:
{{long::actions}}
```

### Bug Report

```
Title: {{title}}
Priority: {{priority}}

Description:
{{long::description}}

Steps to Reproduce:
{{long::steps}}

Expected: {{expected}}
Actual: {{actual}}
```

## Using a Snippet

1. **Select** a snippet from the sidebar
2. **Fill** the variables by typing directly inline
3. **Navigate** between variables using Tab (or Shift+Tab to go back)
4. **Preview** updates in real-time as you type
5. **Copy** the final result with the "Copy to Clipboard" button

## Managing Snippets

### Edit a Snippet

- Hover over a snippet in the sidebar
- Click the **pencil icon**
- Make your changes
- Click "Save Changes"

### Delete a Snippet

- Hover over a snippet in the sidebar
- Click the **trash icon**
- Confirm deletion

## Import/Export

### Export Your Snippets

- Click the **"Export"** button in the top-right
- Saves all snippets to a JSON file
- Use for backup or sharing

### Import Snippets

- Click the **"Import"** button
- Select a previously exported JSON file
- Imports merge with existing snippets (doesn't replace)

## Tips & Tricks

### Keyboard Navigation

- **Tab**: Move to next variable
- **Shift+Tab**: Move to previous variable
- Navigate through your template without touching the mouse!

### Variable Types

- Use **short** variables for:
  - Names, titles, emails
  - Dates, numbers, IDs
  - Any single-line text

- Use **long** variables for:
  - Messages, descriptions
  - Code blocks
  - Lists or paragraphs

### Organizing Snippets

- Use clear, descriptive names
- Group similar templates (e.g., "Email: Welcome", "Email: Follow-up")
- Export regularly as backup

### Reusing Variables

If you use the same variable name twice (e.g., `{{name}}` appears multiple times), you only need to fill it once - all instances will be replaced with the same value.

## Data Storage

All snippets are stored in your **browser's LocalStorage**:

- ✅ Persists across page refreshes
- ✅ Private to your browser
- ❌ Not synced across devices
- 💡 Use Import/Export to move between devices

## Troubleshooting

### Variables not showing up?

- Check your syntax: `{{name}}` not `{name}` or `[name]`
- Variable names should be simple: letters, numbers, underscores

### Tab not working?

- Make sure focus is in one of the variable inputs
- Tab navigation only works between variables, not in the editor

### Lost your snippets?

- Check if you're in the same browser
- LocalStorage is browser-specific
- Restore from an exported backup if available

## Need Help?

- Check the README.md for technical details
- Review TESTING_GUIDE.md for feature examples
- Report issues on the project repository
