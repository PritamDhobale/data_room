'use client';

import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useDataRoomActions } from '@/hooks/useDataRoomActions';
import FolderTree from './FolderTree';
import FileExplorer from './FileExplorer';
import { Document } from '@/lib/types';
import {
  ChevronLeft,
  ChevronRight,
  FolderPlus,
  Upload,
  Trash2,
  Download,
  Copy,
  Move,
  FileText,
  File,
  Eye,
  Lock,
  Edit2,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { FolderNode } from '@/lib/explorerMockData';

interface ExplorerLayoutEnhancedProps {
  folders: FolderNode[];
  documents: Document[];
  isAdmin?: boolean;
  title?: string;
}

export default function ExplorerLayoutEnhanced({
  folders,
  documents,
  isAdmin = false,
  title = 'File Explorer',
}: ExplorerLayoutEnhancedProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedPath, setSelectedPath] = useState('');
  const [search, setSearch] = useState('');
  const [newFolderDialogOpen, setNewFolderDialogOpen] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [deleteItemId, setDeleteItemId] = useState<string | null>(null);
  const [renameDialogOpen, setRenameDialogOpen] = useState(false);
  const [renameItemId, setRenameItemId] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState('');

  const {
    createFolder,
    uploadFile,
    deleteDocument,
    copyDocument,
    moveDocument,
    renameDocument,
    toggleVisibility,
  } = useDataRoomActions();

  const filteredDocuments = useMemo(() => {
    return documents.filter(
      (doc) =>
        (selectedPath === '' || doc.folder.startsWith(selectedPath)) &&
        (search === '' || doc.name.toLowerCase().includes(search.toLowerCase()))
    );
  }, [documents, selectedPath, search]);

  const handleCreateFolder = () => {
    if (newFolderName.trim()) {
      const folderPath = selectedPath ? `${selectedPath}/${newFolderName}` : newFolderName;
      createFolder(selectedPath, newFolderName);
      setNewFolderName('');
      setNewFolderDialogOpen(false);
    }
  };

  const handleUploadFile = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.onchange = (e: any) => {
      const file = e.target.files?.[0];
      if (file) {
        uploadFile(
          { name: file.name, type: file.type },
          selectedPath || 'Root'
        );
      }
    };
    input.click();
  };

  const handleRename = () => {
    if (renameItemId && renameValue.trim()) {
      renameDocument(renameItemId, renameValue);
      setRenameDialogOpen(false);
      setRenameItemId(null);
      setRenameValue('');
    }
  };

  const handleDeleteConfirm = () => {
    if (deleteItemId) {
      deleteDocument(deleteItemId);
      setDeleteConfirmOpen(false);
      setDeleteItemId(null);
    }
  };

  const openRenameDialog = (docId: string, currentName: string) => {
    setRenameItemId(docId);
    setRenameValue(currentName);
    setRenameDialogOpen(true);
  };

  const openDeleteConfirm = (docId: string) => {
    setDeleteItemId(docId);
    setDeleteConfirmOpen(true);
  };

  const breadcrumbs = selectedPath ? selectedPath.split('/') : [];

  return (
    <div className="space-y-6">
      {/* Rename Dialog */}
      <Dialog open={renameDialogOpen} onOpenChange={setRenameDialogOpen}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Rename File</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <Input
              placeholder="New name"
              value={renameValue}
              onChange={(e) => setRenameValue(e.target.value)}
              autoFocus
            />
            <div className="flex gap-2 justify-end">
              <Button variant="outline" onClick={() => setRenameDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleRename}>Rename</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirm Dialog */}
      <Dialog open={deleteConfirmOpen} onOpenChange={setDeleteConfirmOpen}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Delete File</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-slate-600 mb-4">
            Are you sure you want to delete this file? This action cannot be undone.
          </p>
          <div className="flex gap-2 justify-end">
            <Button variant="outline" onClick={() => setDeleteConfirmOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDeleteConfirm}>
              Delete
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* New Folder Dialog */}
      <Dialog open={newFolderDialogOpen} onOpenChange={setNewFolderDialogOpen}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>New Folder</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <Input
              placeholder="Folder name"
              value={newFolderName}
              onChange={(e) => setNewFolderName(e.target.value)}
              autoFocus
            />
            <div className="flex gap-2 justify-end">
              <Button variant="outline" onClick={() => setNewFolderDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleCreateFolder}>Create</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-slate-900">{title}</h1>
        {isAdmin && (
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setNewFolderDialogOpen(true)}
              className="gap-2"
            >
              <FolderPlus className="h-4 w-4" />
              New Folder
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleUploadFile}
              className="gap-2"
            >
              <Upload className="h-4 w-4" />
              Upload File
            </Button>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="flex gap-4 border border-slate-200 rounded-lg bg-white overflow-hidden min-h-96">
        {/* Sidebar */}
        <div
          className={cn(
            'border-r border-slate-200 transition-all duration-300',
            sidebarOpen ? 'w-56' : 'w-12'
          )}
        >
          <div className="h-full flex flex-col">
            <div className="p-2 border-b border-slate-200">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="w-full p-2 hover:bg-slate-100 rounded-lg transition"
              >
                {sidebarOpen ? (
                  <ChevronLeft className="h-4 w-4 mx-auto" />
                ) : (
                  <ChevronRight className="h-4 w-4 mx-auto" />
                )}
              </button>
            </div>
            {sidebarOpen && (
              <FolderTree
                folders={folders}
                selectedPath={selectedPath}
                onSelectFolder={setSelectedPath}
                onRenameFolder={(path, newName) => {
                  console.log(`[v0] Rename folder: ${path} -> ${newName}`);
                }}
                readOnly={!isAdmin}
              />
            )}
          </div>
        </div>

        {/* Main Area */}
        <div className="flex-1 flex flex-col">
          {/* Toolbar */}
          <div className="p-4 border-b border-slate-200 space-y-4">
            <Input
              placeholder="Search files..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="max-w-xs"
            />

            {/* Breadcrumbs */}
            <div className="flex items-center gap-2 text-sm">
              <button
                onClick={() => setSelectedPath('')}
                className={cn(
                  'px-2 py-1 rounded hover:bg-slate-100',
                  selectedPath === '' ? 'text-blue-600 font-medium' : 'text-slate-600'
                )}
              >
                Root
              </button>
              {breadcrumbs.map((crumb, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <span className="text-slate-400">/</span>
                  <span className="text-slate-600">{crumb}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Files */}
          <div className="flex-1 overflow-y-auto p-4 bg-white">
            {filteredDocuments.length === 0 ? (
              <p className="text-sm text-slate-600 text-center py-8">No files in this folder</p>
            ) : (
              <div className="space-y-2">
                {filteredDocuments.map((doc) => {
                  // Import icons at the component level
                  const FileIcon = doc.fileType.toLowerCase() === 'pdf' ? FileText : File;
                  const visibilityIcon = doc.visibility === 'Client Visible' ? Eye : Lock;
                  const VisibilityIcon = visibilityIcon;

                  return (
                    <div
                      key={doc.id}
                      className="flex items-center justify-between p-3 bg-slate-50 hover:bg-slate-100 rounded-lg border border-slate-200 transition group"
                    >
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <FileIcon className="h-4 w-4 text-slate-400 flex-shrink-0" />
                        <div className="min-w-0 flex-1">
                          <p className="font-medium text-slate-900 text-sm truncate">
                            {doc.name}
                          </p>
                          <p className="text-xs text-slate-600">
                            {doc.uploadedBy} • {new Date(doc.uploadedAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 flex-shrink-0 ml-2">
                        <Badge
                          variant={
                            doc.visibility === 'Client Visible' ? 'secondary' : 'outline'
                          }
                          className="text-xs"
                        >
                          <VisibilityIcon className="h-3 w-3 mr-1" />
                          {doc.visibility === 'Client Visible' ? 'Shared' : 'Internal'}
                        </Badge>

                        {isAdmin && (
                          <div className="hidden group-hover:flex gap-1">
                            <button
                              onClick={() =>
                                toggleVisibility(doc.id)
                              }
                              title="Toggle visibility"
                              className="p-1.5 hover:bg-slate-200 rounded transition"
                            >
                              <VisibilityIcon className="h-4 w-4 text-slate-600" />
                            </button>
                            <button
                              onClick={() => openRenameDialog(doc.id, doc.name)}
                              title="Rename"
                              className="p-1.5 hover:bg-slate-200 rounded transition"
                            >
                              <Edit2 className="h-4 w-4 text-slate-600" />
                            </button>
                            <button
                              onClick={() => copyDocument(doc.id)}
                              title="Copy"
                              className="p-1.5 hover:bg-slate-200 rounded transition"
                            >
                              <Copy className="h-4 w-4 text-slate-600" />
                            </button>
                            <button
                              onClick={() => openDeleteConfirm(doc.id)}
                              title="Delete"
                              className="p-1.5 hover:bg-red-100 text-red-600 rounded transition"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
