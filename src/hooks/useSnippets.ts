import { useState, useEffect } from 'react';
import type { Snippet } from '../types';
import { loadSnippets, saveSnippets } from '../utils/storage';
import { parseVariables } from '../utils/variableParser';

export function useSnippets() {
  const [snippets, setSnippets] = useState<Snippet[]>(() => {
    // Initialize from localStorage on first render
    return loadSnippets();
  });

  // Save whenever snippets change
  useEffect(() => {
    saveSnippets(snippets);
    console.log('Saved to localStorage:', snippets.length, 'snippets');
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
