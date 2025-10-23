import { useState } from 'react';
import type { Snippet } from './types';
import { useSnippets } from './hooks/useSnippets';
import { SnippetList } from './components/SnippetList';
import { SnippetUsage } from './components/SnippetUsage';
import { SnippetEditor } from './components/SnippetEditor';
import { ImportExport } from './components/ImportExport';
import { FileText } from 'lucide-react';

function App() {
  const { snippets, createSnippet, updateSnippet, deleteSnippet, replaceAllSnippets } = useSnippets();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [editingSnippet, setEditingSnippet] = useState<Snippet | null | 'new'>(null);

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

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Top Bar */}
      <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FileText size={24} className="text-primary-500" />
          <h1 className="text-lg font-semibold text-gray-900">Prompt Builder</h1>
        </div>
        <ImportExport snippets={snippets} onImport={replaceAllSnippets} />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        <SnippetList
          snippets={snippets}
          selectedId={selectedId}
          onSelect={setSelectedId}
          onEdit={setEditingSnippet}
          onDelete={handleDelete}
          onNew={() => setEditingSnippet('new')}
        />

        {/* Main Panel */}
        {selectedSnippet ? (
          <SnippetUsage snippet={selectedSnippet} />
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-400">
            <div className="text-center">
              <FileText size={64} className="mx-auto mb-4 text-gray-300" />
              <p className="text-lg">Select a snippet to get started</p>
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
