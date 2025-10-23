import type { Snippet } from '../types';
import { FileText, Plus, Edit2, Trash2, X } from 'lucide-react';

interface SnippetListProps {
  snippets: Snippet[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onEdit: (snippet: Snippet) => void;
  onDelete: (id: string) => void;
  onNew: () => void;
  isMobileMenuOpen: boolean;
  onCloseMobileMenu: () => void;
}

export function SnippetList({
  snippets,
  selectedId,
  onSelect,
  onEdit,
  onDelete,
  onNew,
  isMobileMenuOpen,
  onCloseMobileMenu,
}: SnippetListProps) {
  return (
    <>
      {/* Mobile overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={onCloseMobileMenu}
        />
      )}

      {/* Sidebar - Drawer on mobile, always visible on desktop */}
      <div
        className={`
          fixed md:relative inset-y-0 left-0 z-50 md:z-auto
          w-80 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col h-full
          transform transition-transform duration-300 ease-in-out
          ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}
      >
        {/* Header */}
        <div className="p-3 md:p-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-lg md:text-xl font-semibold text-gray-900 dark:text-gray-100">Snippets</h1>
            <div className="flex items-center gap-2">
              <button
                onClick={onNew}
                className="p-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
                title="New Snippet"
              >
                <Plus size={20} />
              </button>
              {/* Mobile close button */}
              <button
                onClick={onCloseMobileMenu}
                className="md:hidden p-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                title="Close menu"
              >
                <X size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto">
          {snippets.length === 0 ? (
            <div className="p-6 md:p-8 text-center text-gray-500 dark:text-gray-400">
              <FileText size={48} className="mx-auto mb-3 text-gray-300 dark:text-gray-600" />
              <p className="text-sm">No snippets yet</p>
              <p className="text-xs mt-1">Click + to create one</p>
            </div>
          ) : (
            <div className="p-2">
              {snippets.map(snippet => (
                <div
                  key={snippet.id}
                  className={`group p-3 rounded-lg mb-2 cursor-pointer transition-colors ${
                    selectedId === snippet.id
                      ? 'bg-primary-50 dark:bg-primary-900/30 border border-primary-200 dark:border-primary-700'
                      : 'bg-gray-50 dark:bg-gray-700/50 border border-transparent hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                  onClick={() => onSelect(snippet.id)}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                        {snippet.name}
                      </h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        {snippet.variables.length} variable{snippet.variables.length !== 1 ? 's' : ''}
                      </p>
                    </div>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onEdit(snippet);
                        }}
                        className="p-1.5 text-gray-600 dark:text-gray-400 hover:bg-white dark:hover:bg-gray-600 hover:text-primary-600 dark:hover:text-primary-400 rounded transition-colors"
                        title="Edit"
                      >
                        <Edit2 size={14} />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (confirm(`Delete "${snippet.name}"?`)) {
                            onDelete(snippet.id);
                          }
                        }}
                        className="p-1.5 text-gray-600 dark:text-gray-400 hover:bg-white dark:hover:bg-gray-600 hover:text-red-600 dark:hover:text-red-400 rounded transition-colors"
                        title="Delete"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
