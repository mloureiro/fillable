import { useState, useEffect } from 'react';
import type { Snippet } from '../types';
import { parseSegments, replaceVariables } from '../utils/variableParser';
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

  // Build preview with highlighting info
  const buildPreviewSegments = () => {
    const parts: Array<{text: string; isVariable: boolean; filled: boolean}> = [];
    const regex = /\{\{(?:(?:short|long)::)?([^}]+)\}\}/g;
    let lastIndex = 0;
    let match;

    while ((match = regex.exec(snippet.template)) !== null) {
      // Add text before variable
      if (match.index > lastIndex) {
        parts.push({
          text: snippet.template.slice(lastIndex, match.index),
          isVariable: false,
          filled: false
        });
      }

      // Add variable (either filled value or {{syntax}})
      const varName = match[1].trim();
      const value = values[varName];

      if (value) {
        parts.push({text: value, isVariable: true, filled: true});
      } else {
        parts.push({text: match[0], isVariable: true, filled: false});
      }

      lastIndex = regex.lastIndex;
    }

    // Add remaining text
    if (lastIndex < snippet.template.length) {
      parts.push({
        text: snippet.template.slice(lastIndex),
        isVariable: false,
        filled: false
      });
    }

    return parts;
  };

  const previewSegments = buildPreviewSegments();

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden">
      <div className="border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 md:px-6 py-3 md:py-4">
        <h2 className="text-xl md:text-2xl font-semibold text-gray-900 dark:text-gray-100">{snippet.name}</h2>
      </div>

      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 md:space-y-6">
        {/* Copy Button */}
        <div className="flex justify-end">
          <button
            onClick={handleCopy}
            className="flex items-center justify-center gap-2 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors text-sm font-medium w-full sm:w-auto"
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
          <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Fill Variables</h3>
          <InlineEditor segments={segments} values={values} onChange={handleChange} />
        </div>

        {/* Preview */}
        <div>
          <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 md:mb-3">Preview</h3>
          <div className="font-mono text-xs md:text-sm leading-relaxed whitespace-pre-wrap break-words p-4 md:p-6 bg-gray-100 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200">
            {previewSegments.map((segment, i) => {
              if (segment.isVariable) {
                if (segment.filled) {
                  // Filled variable - highlight in green
                  return (
                    <span key={i} className="bg-green-100 dark:bg-green-900/40 text-green-800 dark:text-green-300 px-1 rounded border border-green-300 dark:border-green-700">
                      {segment.text}
                    </span>
                  );
                } else {
                  // Unfilled variable - highlight in yellow
                  return (
                    <span key={i} className="bg-yellow-100 dark:bg-yellow-900/40 text-yellow-800 dark:text-yellow-300 px-1 rounded border border-yellow-300 dark:border-yellow-700">
                      {segment.text}
                    </span>
                  );
                }
              }
              return <span key={i}>{segment.text}</span>;
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
