'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import FolderTree from '@/components/FolderTree';
import FileExplorer from '@/components/FileExplorer';
import { Document } from '@/lib/types';
import { cn } from '@/lib/utils';
import type { FolderNode } from '@/lib/explorerMockData';

interface ExplorerLayoutProps {
  folders: FolderNode[];
  documents: Document[];
  isAdmin?: boolean;
  title: string;
}

export default function ExplorerLayout({
  folders,
  documents,
  isAdmin = false,
  title,
}: ExplorerLayoutProps) {
  const [selectedFolder, setSelectedFolder] = useState('');
  const [treeOpen, setTreeOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  // Filter documents for selected folder
  const filteredDocuments = documents.filter((doc) => {
    const matchesFolder = selectedFolder === '' 
      ? true 
      : doc.folder === selectedFolder;
    const matchesSearch = searchQuery === ''
      ? true
      : doc.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFolder && matchesSearch;
  });

  // Get breadcrumbs from selected folder path
  const breadcrumbs = selectedFolder ? selectedFolder.split('/').filter(Boolean) : [];

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">{title}</h1>
      </div>

      {/* Main explorer layout with collapsible folder tree */}
      <div className="flex gap-0 bg-white rounded-lg border border-slate-200 overflow-hidden" style={{ minHeight: '500px' }}>
        {/* Toggle button for folder tree */}
        {treeOpen && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setTreeOpen(false)}
            className="absolute left-0 top-0 -ml-3 -mt-3 z-10 h-6 w-6 p-0 rounded-full bg-white border border-slate-200"
            title="Collapse folder tree"
          >
            <ChevronLeft className="h-3 w-3" />
          </Button>
        )}

        {!treeOpen && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setTreeOpen(true)}
            className="absolute left-0 top-2 h-6 w-6 p-0 rounded-full bg-white border border-slate-200 z-10"
            title="Expand folder tree"
          >
            <ChevronRight className="h-3 w-3" />
          </Button>
        )}

        {/* Folder Tree Sidebar */}
        {treeOpen && (
          <div className="w-56 border-r border-slate-200 flex flex-col">
            <div className="p-3 border-b border-slate-200">
              <p className="text-xs font-semibold text-slate-600 uppercase">Folders</p>
            </div>
            <FolderTree
              folders={folders}
              selectedPath={selectedFolder}
              onSelectFolder={setSelectedFolder}
              readOnly={!isAdmin}
            />
          </div>
        )}

        {/* Main Content */}
        <div className="flex-1 p-6 overflow-y-auto">
          <FileExplorer
            files={filteredDocuments}
            breadcrumbs={breadcrumbs}
            onNavigate={setSelectedFolder}
            onSearch={setSearchQuery}
            searchQuery={searchQuery}
            isAdmin={isAdmin}
            onDelete={(fileId) => {
              console.log('[v0] Delete file:', fileId);
            }}
            onCopy={(fileId) => {
              console.log('[v0] Copy file:', fileId);
            }}
            onMove={(fileId) => {
              console.log('[v0] Move file:', fileId);
            }}
          />
        </div>
      </div>
    </div>
  );
}
