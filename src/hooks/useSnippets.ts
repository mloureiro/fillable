import { useState, useEffect, useRef } from 'react';
import type { Snippet } from '../types';
import { loadSnippets, saveSnippets } from '../utils/storage';
import { parseVariables } from '../utils/variableParser';

export function useSnippets() {
  const [snippets, setSnippets] = useState<Snippet[]>([]);
  const isInitialLoad = useRef(true);

  // Load on mount
  useEffect(() => {
    setSnippets(loadSnippets());
    isInitialLoad.current = false;
  }, []);

  // Save whenever snippets change (but not on initial load)
  useEffect(() => {
    if (!isInitialLoad.current) {
      saveSnippets(snippets);
    }
  }, [snippets]);

  const createSnippet = (name: string, template: string): Snippet => {
    const snippet: Snippet = {
      id: crypto.randomUUID(),
      name,
      template,
      variables: parseVariables(template),
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };

    setSnippets(prev => [...prev, snippet]);
    return snippet;
  };

  const updateSnippet = (id: string, name: string, template: string): void => {
    setSnippets(prev =>
      prev.map(snippet =>
        snippet.id === id
          ? {
              ...snippet,
              name,
              template,
              variables: parseVariables(template),
              updatedAt: Date.now(),
            }
          : snippet
      )
    );
  };

  const deleteSnippet = (id: string): void => {
    setSnippets(prev => prev.filter(snippet => snippet.id !== id));
  };

  const replaceAllSnippets = (newSnippets: Snippet[]): void => {
    setSnippets(newSnippets);
  };

  return {
    snippets,
    createSnippet,
    updateSnippet,
    deleteSnippet,
    replaceAllSnippets,
  };
}
