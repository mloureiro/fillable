# Prompt Builder

A browser-based snippet manager where snippets can contain variables that users fill in before copying the final text.

## ✨ Key Features

- **Inline Variable Editing**: Variables appear inline within your text, like VS Code snippet placeholders
- **Tab Navigation**: Use Tab/Shift+Tab to navigate between variables without leaving the context
- **Smart Input Types**: Short variables use inline inputs, long variables use textareas
- **Real-time Preview**: See your final output update as you type
- **LocalStorage Persistence**: All snippets saved in your browser
- **Import/Export**: Backup and share your snippets as JSON files
- **Modern UI**: Clean, minimal design with Tailwind CSS

## 🚀 Quick Start

### Installation

```bash
npm install --legacy-peer-deps
```

### Development

```bash
npm run dev
```

Open your browser to `http://localhost:5173/`

### Build

```bash
npm run build
```

## 📝 Variable Syntax

Create snippets with variables using this syntax:

```
{{name}}              → Short variable (inline input)
{{short::name}}       → Short variable (explicit)
{{long::description}} → Long variable (textarea block)
```

### Example Snippet

```
Hello {{name}},

I wanted to reach out about {{topic}}.

{{long::message}}

Best regards,
{{sender}}
```

When you use this snippet:
- `name`, `topic`, and `sender` appear as inline inputs
- `message` appears as a full-width textarea
- Press Tab to move between variables
- See the preview update in real-time
- Click "Copy" to copy the final result

## 🎯 Use Cases

- **Email Templates**: Personalized emails with variable content
- **Code Snippets**: Function templates with customizable parts
- **Documentation**: Reusable doc sections with variable examples
- **Meeting Notes**: Standardized note formats
- **Bug Reports**: Consistent bug report structure

## 🏗️ Architecture

### Tech Stack

- **Vite** - Fast build tool and dev server
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **lucide-react** - Icons

### Project Structure

```
src/
├── types/              # TypeScript type definitions
├── utils/
│   ├── variableParser.ts   # Parse {{var}} syntax
│   └── storage.ts          # LocalStorage operations
├── hooks/
│   └── useSnippets.ts      # Snippet CRUD operations
├── components/
│   ├── InlineEditor.tsx    # Core inline editing UI
│   ├── SnippetUsage.tsx    # Main usage view
│   ├── SnippetList.tsx     # Sidebar snippet list
│   ├── SnippetEditor.tsx   # Create/edit modal
│   └── ImportExport.tsx    # Import/export buttons
└── App.tsx                 # Main application
```

### Key Implementation Details

#### Variable Parsing

The parser extracts variables from templates and converts them into segments for rendering:

- `"Hello {{name}}"` → `[{type: "text", content: "Hello "}, {type: "variable", variable: {name: "name", type: "short"}}]`

#### Inline Rendering

Segments are rendered as alternating text and input elements:

```tsx
<span>Hello </span><input /><span>, about </span><input />
```

Short variables use `display: inline-block`, long variables use `display: block; width: 100%`.

#### Tab Navigation

All inputs are collected in order with refs. On Tab keydown, focus moves to the next input (with wrapping).

## 📚 Documentation

- **[USER_GUIDE.md](USER_GUIDE.md)** - How to use the application
- **[TESTING_GUIDE.md](TESTING_GUIDE.md)** - Complete testing scenarios
- **[IMPLEMENTATION_PLAN.md](IMPLEMENTATION_PLAN.md)** - Development plan and architecture decisions
- **[ADVICES_FOR_FUTURE_ME.local.md](ADVICES_FOR_FUTURE_ME.local.md)** - Lessons learned from previous attempts

## 🔧 Development

### Install Dependencies

```bash
npm install --legacy-peer-deps
```

Note: `--legacy-peer-deps` is required due to package resolution issues.

### Development Server

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 🎨 Design Philosophy

**Option A: Minimal Modern**
- Clean, lots of whitespace
- Subtle shadows and borders
- Light gray background (#f9fafb)
- White cards with clean spacing
- Blue accent color (#3b82f6)
- Inspired by: GitHub, Linear, Vercel

## 🐛 Known Issues

None currently! This is v3 after learning from previous attempts:
- v1: Traditional form layout (rejected - missed inline editing requirement)
- v2: Inline editing but "Windows 3.11" UI + edit bug (rejected)
- v3: Inline editing + modern UI + all bugs fixed ✅

## 📄 License

MIT

## 🙏 Acknowledgments

Built with attention to user feedback and learning from previous iterations. Special thanks to the user for the detailed requirements and advice document!
