import { useRef } from 'react';
import type { Snippet } from '../types';
import { exportSnippets, importSnippets } from '../utils/storage';
import { Download, Upload } from 'lucide-react';

interface ImportExportProps {
  snippets: Snippet[];
  onImport: (snippets: Snippet[]) => void;
}

export function ImportExport({ snippets, onImport }: ImportExportProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleExport = () => {
    exportSnippets(snippets);
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const imported = await importSnippets(file);
      onImport(imported);
      alert(`Successfully imported ${imported.length} snippets!`);
    } catch (error) {
      alert('Failed to import snippets. Please check the file format.');
    }

    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="flex gap-2">
      <button
        onClick={handleExport}
        disabled={snippets.length === 0}
        className="flex items-center gap-2 px-3 py-2 text-sm bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        title="Export all snippets"
      >
        <Download size={16} />
        <span className="hidden sm:inline">Export</span>
      </button>
      <button
        onClick={handleImportClick}
        className="flex items-center gap-2 px-3 py-2 text-sm bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
        title="Import snippets"
      >
        <Upload size={16} />
        <span className="hidden sm:inline">Import</span>
      </button>
      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        onChange={handleFileChange}
        className="hidden"
      />
    </div>
  );
}
