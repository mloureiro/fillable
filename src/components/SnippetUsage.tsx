import { useState, useEffect } from 'react';
import type { Snippet } from '../types';
import { parseSegments, replaceVariables, replaceVariablesForPreview } from '../utils/variableParser';
import { InlineEditor } from './InlineEditor';
import { Copy, Check } from 'lucide-react';

interface SnippetUsageProps {
  snippet: Snippet;
}

export function SnippetUsage({ snippet }: SnippetUsageProps) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);

  // Reset values when snippet changes (FIX for v2 bug)
  useEffect(() => {
    const initialValues: Record<string, string> = {};
    snippet.variables.forEach(variable => {
      initialValues[variable.name] = '';
    });
    setValues(initialValues);
    setCopied(false);
  }, [snippet.id]); // Depend on snippet.id to detect changes

  const handleChange = (name: string, value: string) => {
    setValues(prev => ({ ...prev, [name]: value }));
  };

  const handleCopy = async () => {
    const result = replaceVariables(snippet.template, values);
    await navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const segments = parseSegments(snippet.template, snippet.variables);
  const preview = replaceVariablesForPreview(snippet.template, values);

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden">
      <div className="border-b border-gray-200 bg-white px-6 py-4">
        <h2 className="text-2xl font-semibold text-gray-900">{snippet.name}</h2>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {/* Copy Button */}
        <div className="flex justify-end">
          <button
            onClick={handleCopy}
            className="flex items-center gap-2 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors text-sm font-medium"
          >
            {copied ? (
              <>
                <Check size={16} />
                Copied!
              </>
            ) : (
              <>
                <Copy size={16} />
                Copy to Clipboard
              </>
            )}
          </button>
        </div>

        {/* Inline Editor */}
        <div>
          <h3 className="text-sm font-medium text-gray-700 mb-3">Fill Variables</h3>
          <InlineEditor segments={segments} values={values} onChange={handleChange} />
        </div>

        {/* Preview */}
        <div>
          <h3 className="text-sm font-medium text-gray-700 mb-3">Preview</h3>
          <div className="font-mono text-sm leading-relaxed whitespace-pre-wrap break-words p-6 bg-gray-100 rounded-lg border border-gray-200 text-gray-800">
            {preview.split(/(\{\{(?:(?:short|long)::)?[^}]+\}\})/).map((part, i) => {
              if (part.match(/\{\{(?:(?:short|long)::)?[^}]+\}\}/)) {
                // This is an unfilled variable - highlight it
                return (
                  <span key={i} className="bg-yellow-100 text-yellow-800 px-1 rounded border border-yellow-300">
                    {part}
                  </span>
                );
              }
              return <span key={i}>{part}</span>;
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
