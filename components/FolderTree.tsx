'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { ChevronRight, Folder, ChevronDown, Edit2, Check, X } from 'lucide-react';
import type { FolderNode } from '@/lib/explorerMockData';

interface FolderTreeProps {
  folders: FolderNode[];
  selectedPath?: string;
  onSelectFolder: (path: string) => void;
  onRenameFolder?: (path: string, newName: string) => void;
  readOnly?: boolean;
}

export default function FolderTree({
  folders,
  selectedPath = '',
  onSelectFolder,
  onRenameFolder,
  readOnly = false,
}: FolderTreeProps) {
  const [expandedPaths, setExpandedPaths] = useState<Set<string>>(new Set());
  const [editingPath, setEditingPath] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');

  const toggleExpand = (path: string) => {
    const newExpanded = new Set(expandedPaths);
    if (newExpanded.has(path)) {
      newExpanded.delete(path);
    } else {
      newExpanded.add(path);
    }
    setExpandedPaths(newExpanded);
  };

  const handleStartEdit = (path: string, currentName: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!readOnly) {
      setEditingPath(path);
      setEditValue(currentName);
    }
  };

  const handleSaveEdit = (path: string) => {
    if (editValue.trim() && onRenameFolder) {
      onRenameFolder(path, editValue.trim());
    }
    setEditingPath(null);
    setEditValue('');
  };

  const handleCancelEdit = () => {
    setEditingPath(null);
    setEditValue('');
  };

  const renderFolder = (folder: FolderNode, depth: number = 0) => {
    const isExpanded = expandedPaths.has(folder.path);
    const isSelected = selectedPath === folder.path;
    const hasChildren = folder.children && folder.children.length > 0;
    const isEditing = editingPath === folder.path;

    return (
      <div key={folder.path}>
        <div
          onClick={() => {
            if (hasChildren) {
              toggleExpand(folder.path);
            }
            onSelectFolder(folder.path);
          }}
          className={cn(
            'w-full flex items-center gap-2 px-3 py-2 text-sm rounded-md transition cursor-pointer group',
            isSelected
              ? 'bg-teal-50 text-teal-700 font-medium'
              : 'text-slate-700 hover:bg-slate-100'
          )}
          style={{ paddingLeft: `${12 + depth * 16}px` }}
        >
          {/* Expand/collapse chevron */}
          <div className="w-4 flex-shrink-0 flex items-center justify-center">
            {hasChildren && (
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  toggleExpand(folder.path);
                }}
                className="cursor-pointer hover:bg-slate-200 rounded p-0.5"
              >
                {isExpanded ? (
                  <ChevronDown className="h-4 w-4" />
                ) : (
                  <ChevronRight className="h-4 w-4" />
                )}
              </div>
            )}
          </div>

          {/* Folder icon */}
          <Folder className={cn('h-4 w-4 flex-shrink-0', isSelected ? 'text-teal-600' : 'text-slate-400')} />

          {/* Folder name or edit input */}
          {isEditing ? (
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-1 flex-1 min-w-0"
            >
              <input
                autoFocus
                type="text"
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSaveEdit(folder.path);
                  if (e.key === 'Escape') handleCancelEdit();
                }}
                className="flex-1 px-2 py-0.5 text-sm border border-slate-300 rounded focus:outline-none focus:border-teal-500"
              />
              <button
                onClick={() => handleSaveEdit(folder.path)}
                className="p-0.5 hover:bg-emerald-100 text-emerald-600 rounded"
                title="Save"
              >
                <Check className="h-3.5 w-3.5" />
              </button>
              <button
                onClick={handleCancelEdit}
                className="p-0.5 hover:bg-red-100 text-red-600 rounded"
                title="Cancel"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <>
              <span className="flex-1 text-left truncate">{folder.name}</span>
              {!readOnly && (
                <button
                  onClick={(e) => handleStartEdit(folder.path, folder.name, e)}
                  className="p-0.5 opacity-0 group-hover:opacity-100 hover:bg-slate-200 text-slate-500 rounded transition"
                  title="Rename"
                >
                  <Edit2 className="h-3.5 w-3.5" />
                </button>
              )}
              {folder.fileCount !== undefined && (
                <span className="text-xs text-slate-500 flex-shrink-0">
                  {folder.fileCount}
                </span>
              )}
            </>
          )}
        </div>

        {hasChildren && isExpanded && (
          <div>
            {folder.children!.map((child) =>
              renderFolder(child, depth + 1)
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="h-full overflow-y-auto bg-white border-r border-slate-200 p-2">
      <div className="space-y-1">
        {folders.map((folder) => renderFolder(folder))}
      </div>
    </div>
  );
}
