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
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (snippet) {
      setName(snippet.name);
      setTemplate(snippet.template);
    } else {
      setName('');
      setTemplate('');
    }
    setNameError(false);
  }, [snippet]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setNameError(true);
      return;
    }
    if (name.trim() && template.trim()) {
      onSave(name.trim(), template.trim());
      onClose();
    }
  };

  const insertVariable = (type: 'short' | 'long') => {
    // Prompt for variable name
    const varName = prompt(`Enter variable name (e.g., "name", "email", "message"):`);
    if (!varName || !varName.trim()) return;

    const cleanVarName = varName.trim();
    const varSyntax = type === 'short' ? `{{${cleanVarName}}}` : `{{long::${cleanVarName}}}`;

    // Insert at cursor position
    const textarea = textareaRef.current;
    if (textarea) {
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const newTemplate = template.substring(0, start) + varSyntax + template.substring(end);
      setTemplate(newTemplate);

      // Set cursor position after inserted variable
      setTimeout(() => {
        textarea.selectionStart = textarea.selectionEnd = start + varSyntax.length;
        textarea.focus();
      }, 0);
    } else {
      // Fallback: append to end
      setTemplate(prev => prev + varSyntax);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">
            {snippet ? 'Edit Snippet' : 'New Snippet'}
          </h2>
          <button
            onClick={onClose}
            className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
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
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                nameError ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {nameError && (
              <p className="mt-1 text-sm text-red-600">Snippet name is required</p>
            )}
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-gray-700">
                Template
              </label>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => insertVariable('short')}
                  className="text-xs px-3 py-1 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors"
                >
                  + Short Variable
                </button>
                <button
                  type="button"
                  onClick={() => insertVariable('long')}
                  className="text-xs px-3 py-1 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors"
                >
                  + Long Variable
                </button>
              </div>
            </div>
            <textarea
              ref={textareaRef}
              value={template}
              onChange={e => setTemplate(e.target.value)}
              placeholder="Hello {{name}},&#10;&#10;{{long::message}}&#10;&#10;Best regards"
              required
              rows={12}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
            />
            <p className="mt-2 text-xs text-gray-500">
              Use <code className="px-1 py-0.5 bg-gray-100 rounded">{'{{name}}'}</code> for short variables,
              <code className="px-1 py-0.5 bg-gray-100 rounded ml-1">{'{{long::name}}'}</code> for long ones.
              <br />
              <span className="text-gray-600 font-medium">Tip:</span> Using the same variable name multiple times will fill all instances with the same value.
            </p>
          </div>
        </form>

        {/* Footer */}
        <div className="flex justify-end gap-3 p-6 border-t border-gray-200">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
          >
            {snippet ? 'Save Changes' : 'Create Snippet'}
          </button>
        </div>
      </div>
    </div>
  );
}
