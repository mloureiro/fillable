import { useState, useEffect, useRef } from 'react';
import type { Snippet } from '../types';
import { X } from 'lucide-react';

interface SnippetEditorProps {
  snippet: Snippet | null; // null = new snippet
  onSave: (name: string, template: string) => void;
  onClose: () => void;
}

export function SnippetEditor({ snippet, onSave, onClose }: SnippetEditorProps) {
  const [name, setName] = useState('');
  const [template, setTemplate] = useState('');
  const [nameError, setNameError] = useState(false);
  const [templateError, setTemplateError] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const highlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (snippet) {
      setName(snippet.name);
      setTemplate(snippet.template);
    } else {
      setName('');
      setTemplate('');
    }
    setNameError(false);
    setTemplateError('');
  }, [snippet]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate name
    if (!name.trim()) {
      setNameError(true);
      return;
    }

    // Validate template for incomplete variables (e.g., {{<name>}} or {{long::<name>}})
    const incompleteVarRegex = /\{\{(?:(?:short|long)::)?<[^>]*>\}\}/;
    if (incompleteVarRegex.test(template)) {
      setTemplateError('Please replace all <name> placeholders with actual variable names');
      return;
    }

    // Validate that all variables have alphanumeric names
    const variableRegex = /\{\{(?:(?:short|long)::)?([^}]+)\}\}/g;
    const matches = [...template.matchAll(variableRegex)];
    for (const match of matches) {
      const varName = match[1].trim();
      if (!/^[a-zA-Z0-9_]+$/.test(varName)) {
        setTemplateError(`Variable "${varName}" must contain only letters, numbers, and underscores`);
        return;
      }
    }

    if (name.trim() && template.trim()) {
      onSave(name.trim(), template.trim());
      onClose();
    }
  };

  const handleScroll = () => {
    if (textareaRef.current && highlightRef.current) {
      highlightRef.current.scrollTop = textareaRef.current.scrollTop;
      highlightRef.current.scrollLeft = textareaRef.current.scrollLeft;
    }
  };

  const insertVariable = (type: 'short' | 'long') => {
    // Insert placeholder with <name> selected
    const placeholder = '<name>';
    const varSyntax = type === 'short' ? `{{${placeholder}}}` : `{{long::${placeholder}}}`;

    const textarea = textareaRef.current;
    if (textarea) {
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const newTemplate = template.substring(0, start) + varSyntax + template.substring(end);
      setTemplate(newTemplate);

      // Clear any previous error
      setTemplateError('');

      // Select the <name> part so user can immediately type
      setTimeout(() => {
        const placeholderStart = start + (type === 'short' ? 2 : 8); // Position after {{ or {{long::
        const placeholderEnd = placeholderStart + placeholder.length;
        textarea.selectionStart = placeholderStart;
        textarea.selectionEnd = placeholderEnd;
        textarea.focus();
      }, 0);
    } else {
      // Fallback: append to end
      setTemplate(prev => prev + varSyntax);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-3 md:p-4 z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-3xl w-full max-h-screen md:max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 md:p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg md:text-xl font-semibold text-gray-900 dark:text-gray-100">
            {snippet ? 'Edit Snippet' : 'New Snippet'}
          </h2>
          <button
            onClick={onClose}
            className="p-1 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 md:space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Snippet Name
            </label>
            <input
              type="text"
              value={name}
              onChange={e => {
                setName(e.target.value);
                if (nameError && e.target.value.trim()) {
                  setNameError(false);
                }
              }}
              placeholder="e.g., Email Template"
              required
              className={`w-full px-3 py-2 border rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                nameError ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
              }`}
            />
            {nameError && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">Snippet name is required</p>
            )}
          </div>

          <div>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Template
              </label>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => insertVariable('short')}
                  className="text-xs px-3 py-1.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors flex-1 sm:flex-none"
                >
                  + Short Variable
                </button>
                <button
                  type="button"
                  onClick={() => insertVariable('long')}
                  className="text-xs px-3 py-1.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors flex-1 sm:flex-none"
                >
                  + Long Variable
                </button>
              </div>
            </div>
            {/* Textarea with syntax highlighting overlay */}
            <div className="relative">
              {/* Highlighted background layer */}
              <div
                ref={highlightRef}
                className="absolute inset-0 px-3 py-2 font-mono text-sm whitespace-pre-wrap break-words overflow-hidden pointer-events-none rounded-lg"
                style={{
                  lineHeight: '1.5',
                  wordWrap: 'break-word',
                  color: 'transparent'
                }}
              >
                {template.split(/(\{\{(?:(?:short|long)::)?[^}]+\}\})/).map((part, i) => {
                  if (part.match(/\{\{(?:(?:short|long)::)?[^}]+\}\}/)) {
                    const isIncomplete = part.includes('<') && part.includes('>');
                    return (
                      <span
                        key={i}
                        className={`${
                          isIncomplete
                            ? 'bg-red-200'
                            : 'bg-blue-200'
                        }`}
                        style={{color: 'transparent'}}
                      >
                        {part}
                      </span>
                    );
                  }
                  return <span key={i}>{part}</span>;
                })}
              </div>

              {/* Textarea */}
              <textarea
                ref={textareaRef}
                value={template}
                onChange={e => {
                  setTemplate(e.target.value);
                  if (templateError) {
                    setTemplateError('');
                  }
                }}
                onScroll={handleScroll}
                placeholder="Hello {{name}},&#10;&#10;{{long::message}}&#10;&#10;Best regards"
                required
                rows={12}
                className={`relative w-full px-3 py-2 border rounded-lg font-mono text-sm text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none bg-transparent ${
                  templateError ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                }`}
                style={{
                  lineHeight: '1.5',
                  caretColor: 'currentColor'
                }}
              />
            </div>
            {templateError && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">{templateError}</p>
            )}
            <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
              Use <code className="px-1 py-0.5 bg-gray-100 dark:bg-gray-700 rounded">{'{{name}}'}</code> for short variables,
              <code className="px-1 py-0.5 bg-gray-100 dark:bg-gray-700 rounded ml-1">{'{{long::name}}'}</code> for long ones.
              <br />
              <span className="text-gray-600 dark:text-gray-400 font-medium">Tip:</span> Using the same variable name multiple times will fill all instances with the same value.
            </p>
          </div>
        </form>

        {/* Footer */}
        <div className="flex flex-col-reverse sm:flex-row justify-end gap-2 sm:gap-3 p-4 md:p-6 border-t border-gray-200 dark:border-gray-700">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors w-full sm:w-auto"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors w-full sm:w-auto"
          >
            {snippet ? 'Save Changes' : 'Create Snippet'}
          </button>
        </div>
      </div>
    </div>
  );
}
