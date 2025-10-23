import { useState } from 'react';
import type { Snippet } from './types';
import { useSnippets } from './hooks/useSnippets';
import { SnippetList } from './components/SnippetList';
import { SnippetUsage } from './components/SnippetUsage';
import { SnippetEditor } from './components/SnippetEditor';
import { ImportExport } from './components/ImportExport';
import { ThemeToggle } from './components/ThemeToggle';
import { FileText, Menu } from 'lucide-react';

function App() {
  const { snippets, createSnippet, updateSnippet, deleteSnippet, replaceAllSnippets } = useSnippets();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [editingSnippet, setEditingSnippet] = useState<Snippet | null | 'new'>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const selectedSnippet = snippets.find(s => s.id === selectedId);

  const handleSave = (name: string, template: string) => {
    if (editingSnippet === 'new') {
      const newSnippet = createSnippet(name, template);
      setSelectedId(newSnippet.id);
    } else if (editingSnippet) {
      updateSnippet(editingSnippet.id, name, template);
    }
    setEditingSnippet(null);
  };

  const handleDelete = (id: string) => {
    deleteSnippet(id);
    if (selectedId === id) {
      setSelectedId(null);
    }
  };

  const handleSelectSnippet = (id: string) => {
    setSelectedId(id);
    setIsMobileMenuOpen(false); // Close mobile menu when selecting a snippet
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
      {/* Top Bar */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-3 md:px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            <Menu size={24} className="text-gray-700 dark:text-gray-300" />
          </button>
          <FileText size={24} className="text-primary-500" />
          <h1 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Fillable</h1>
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <ImportExport snippets={snippets} onImport={replaceAllSnippets} />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        <SnippetList
          snippets={snippets}
          selectedId={selectedId}
          onSelect={handleSelectSnippet}
          onEdit={setEditingSnippet}
          onDelete={handleDelete}
          onNew={() => setEditingSnippet('new')}
          isMobileMenuOpen={isMobileMenuOpen}
          onCloseMobileMenu={() => setIsMobileMenuOpen(false)}
        />

        {/* Main Panel - Full width on mobile, flex-1 on desktop */}
        {selectedSnippet ? (
          <SnippetUsage snippet={selectedSnippet} />
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-400 dark:text-gray-500 px-4">
            <div className="text-center">
              <FileText size={48} className="mx-auto mb-4 text-gray-300 dark:text-gray-600 md:w-16 md:h-16" />
              <p className="text-base md:text-lg">Select a snippet to get started</p>
            </div>
          </div>
        )}
      </div>

      {/* Editor Modal */}
      {editingSnippet && (
        <SnippetEditor
          snippet={editingSnippet === 'new' ? null : editingSnippet}
          onSave={handleSave}
          onClose={() => setEditingSnippet(null)}
        />
      )}
    </div>
  );
}

export default App;
