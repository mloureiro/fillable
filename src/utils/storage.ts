import type { Snippet } from '../types';

const STORAGE_KEY = 'prompt-builder-snippets';

/**
 * Load all snippets from localStorage.
 */
export function loadSnippets(): Snippet[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    const snippets = data ? JSON.parse(data) : [];
    console.log('Loaded from localStorage:', snippets.length, 'snippets', snippets);
    return snippets;
  } catch (error) {
    console.error('Failed to load snippets:', error);
    return [];
  }
}

/**
 * Save snippets to localStorage.
 */
export function saveSnippets(snippets: Snippet[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(snippets));
    console.log('Saved to localStorage:', snippets.length, 'snippets');
  } catch (error) {
    console.error('Failed to save snippets:', error);
  }
}

/**
 * Export snippets as JSON file.
 */
export function exportSnippets(snippets: Snippet[]): void {
  const json = JSON.stringify(snippets, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = `prompt-builder-snippets-${Date.now()}.json`;
  link.click();

  URL.revokeObjectURL(url);
}

/**
 * Import snippets from a JSON file.
 * Merges with existing snippets (doesn't replace).
 */
export function importSnippets(file: File): Promise<Snippet[]> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const imported = JSON.parse(e.target?.result as string) as Snippet[];
        const existing = loadSnippets();

        // Merge: if imported has same ID, use imported, otherwise keep both
        const merged = [...imported];
        const importedIds = new Set(imported.map(s => s.id));

        existing.forEach(snippet => {
          if (!importedIds.has(snippet.id)) {
            merged.push(snippet);
          }
        });

        resolve(merged);
      } catch (error) {
        reject(new Error('Invalid JSON file'));
      }
    };

    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
}
