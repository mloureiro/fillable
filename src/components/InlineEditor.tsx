import { useRef, useEffect } from 'react';
import type { KeyboardEvent } from 'react';
import type { Segment } from '../utils/variableParser';

interface InlineEditorProps {
  segments: Segment[];
  values: Record<string, string>;
  onChange: (name: string, value: string) => void;
}

export function InlineEditor({ segments, values, onChange }: InlineEditorProps) {
  const inputRefs = useRef<(HTMLInputElement | HTMLTextAreaElement)[]>([]);

  // Collect all input/textarea refs in order
  useEffect(() => {
    inputRefs.current = inputRefs.current.slice(0, segments.filter(s => s.type === 'variable').length);
  }, [segments]);

  const handleKeyDown = (e: KeyboardEvent, currentIndex: number) => {
    if (e.key === 'Tab') {
      e.preventDefault();

      const totalInputs = inputRefs.current.length;
      if (totalInputs === 0) return;

      if (e.shiftKey) {
        // Shift+Tab: previous input
        const prevIndex = (currentIndex - 1 + totalInputs) % totalInputs;
        inputRefs.current[prevIndex]?.focus();
      } else {
        // Tab: next input
        const nextIndex = (currentIndex + 1) % totalInputs;
        inputRefs.current[nextIndex]?.focus();
      }
    }
  };

  let varIndex = 0;

  return (
    <div className="inline-editor font-mono text-sm md:text-base leading-relaxed whitespace-pre-wrap break-words p-4 md:p-6 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
      {segments.map((segment, segmentIndex) => {
        if (segment.type === 'text') {
          return <span key={segmentIndex} className="text-gray-800 dark:text-gray-200">{segment.content}</span>;
        } else {
          const { variable } = segment;
          const currentVarIndex = varIndex++;

          if (variable.type === 'long') {
            return (
              <textarea
                key={segmentIndex}
                ref={el => { if (el) inputRefs.current[currentVarIndex] = el; }}
                value={values[variable.name] || ''}
                onChange={e => onChange(variable.name, e.target.value)}
                onKeyDown={e => handleKeyDown(e, currentVarIndex)}
                placeholder={variable.name}
                rows={3}
                className="block w-full my-1 px-3 py-2 bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-700 rounded text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 dark:focus:ring-blue-500 focus:bg-blue-100 dark:focus:bg-blue-900/50 transition-colors resize-none text-sm md:text-base"
              />
            );
          } else {
            return (
              <input
                key={segmentIndex}
                ref={el => { if (el) inputRefs.current[currentVarIndex] = el; }}
                type="text"
                value={values[variable.name] || ''}
                onChange={e => onChange(variable.name, e.target.value)}
                onKeyDown={e => handleKeyDown(e, currentVarIndex)}
                placeholder={variable.name}
                className="block md:inline-block w-full md:w-auto my-1 md:mx-1 px-2 py-1 bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-700 rounded text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 dark:focus:ring-blue-500 focus:bg-blue-100 dark:focus:bg-blue-900/50 transition-colors md:min-w-[120px] text-sm md:text-base"
              />
            );
          }
        }
      })}
    </div>
  );
}
