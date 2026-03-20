'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import {
  FileText,
  File,
  FileJson,
  FileArchive,
  MoreVertical,
  Trash2,
  Copy,
  Move,
  Download,
  Eye,
  Lock,
  FolderPlus,
  Upload,
} from 'lucide-react';
import { Document } from '@/lib/types';

interface FileExplorerProps {
  files: Document[];
  breadcrumbs: string[];
  onNavigate: (path: string) => void;
  onSearch: (query: string) => void;
  searchQuery?: string;
  isAdmin?: boolean;
  onDelete?: (fileId: string) => void;
  onCopy?: (fileId: string) => void;
  onMove?: (fileId: string) => void;
  onCreateFolder?: () => void;
  onUploadFile?: () => void;
  onUploadFolder?: () => void;
}

function getFileIcon(fileType: string) {
  const type = fileType.toLowerCase();
  const iconProps = { className: 'h-4 w-4 text-slate-400' };

  if (type === 'pdf') return <FileText {...iconProps} className="h-4 w-4 text-red-500" />;
  if (['doc', 'docx'].includes(type)) return <FileText {...iconProps} className="h-4 w-4 text-blue-500" />;
  if (['xls', 'xlsx'].includes(type)) return <FileText {...iconProps} className="h-4 w-4 text-emerald-500" />;
  if (['ppt', 'pptx'].includes(type)) return <FileText {...iconProps} className="h-4 w-4 text-orange-500" />;
  if (type === 'zip' || type === 'rar') return <FileArchive {...iconProps} className="h-4 w-4 text-yellow-600" />;
  if (type === 'json') return <FileJson {...iconProps} />;
  if (type === 'txt') return <FileText {...iconProps} />;

  return <File {...iconProps} />;
}

export default function FileExplorer({
  files,
  breadcrumbs,
  onNavigate,
  onSearch,
  searchQuery = '',
  isAdmin = false,
  onDelete,
  onCopy,
  onMove,
}: FileExplorerProps) {
  const [localSearch, setLocalSearch] = useState(searchQuery);

  const handleSearch = (value: string) => {
    setLocalSearch(value);
    onSearch(value);
  };

  return (
    <div className="space-y-4">
      {/* Breadcrumb Navigation */}
      <div className="flex items-center gap-2 text-sm">
        <button
          onClick={() => onNavigate('')}
          className={cn(
            'px-2 py-1 rounded hover:bg-slate-100',
            breadcrumbs.length === 0 ? 'text-blue-600 font-medium' : 'text-slate-600'
          )}
        >
          Root
        </button>
        {breadcrumbs.map((crumb, index) => (
          <div key={index} className="flex items-center gap-2">
            <span className="text-slate-400">/</span>
            <button
              onClick={() => onNavigate(breadcrumbs.slice(0, index + 1).join('/'))}
              className={cn(
                'px-2 py-1 rounded hover:bg-slate-100',
                index === breadcrumbs.length - 1
                  ? 'text-blue-600 font-medium'
                  : 'text-slate-600'
              )}
            >
              {crumb}
            </button>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between gap-4">
        <Input
          placeholder="Search files..."
          value={localSearch}
          onChange={(e) => handleSearch(e.target.value)}
          className="max-w-xs"
        />

        {isAdmin && (
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={onCreateFolder}>
              <FolderPlus className="h-4 w-4 mr-1" />
              New Folder
            </Button>
            <Button variant="outline" size="sm" onClick={onUploadFile}>
              <Upload className="h-4 w-4 mr-1" />
              Upload File
            </Button>
            <Button variant="outline" size="sm" onClick={onUploadFolder}>
              <Upload className="h-4 w-4 mr-1" />
              Upload Folder
            </Button>
          </div>
        )}
      </div>

      {/* File List */}
      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
        {files.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-slate-600">No files in this folder</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-200">
            {files.map((file) => (
              <div
                key={file.id}
                className="p-4 hover:bg-slate-50 transition flex items-center justify-between gap-4 group"
              >
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className="flex-shrink-0">
                    {getFileIcon(file.fileType)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-slate-900 text-sm truncate">
                      {file.name}
                    </p>
                    <p className="text-xs text-slate-600 mt-1">
                      Uploaded by {file.uploadedBy} on{' '}
                      {new Date(file.uploadedAt).toLocaleDateString()}
                    </p>
                    {file.linkedRequests.length > 0 && (
                      <p className="text-xs text-slate-600 mt-1">
                        Linked to {file.linkedRequests.length} request(s)
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  <Badge
                    variant={
                      file.visibility === 'Client Visible' ? 'secondary' : 'outline'
                    }
                    className="text-xs"
                  >
                    {file.visibility === 'Client Visible' ? (
                      <>
                        <Eye className="h-3 w-3 mr-1" />
                        Shared
                      </>
                    ) : (
                      <>
                        <Lock className="h-3 w-3 mr-1" />
                        Internal
                      </>
                    )}
                  </Badge>

                  {isAdmin && (
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition"
                        >
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Download className="h-4 w-4 mr-2" />
                          Download
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => onCopy?.(file.id)}
                        >
                          <Copy className="h-4 w-4 mr-2" />
                          Copy
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => onMove?.(file.id)}
                        >
                          <Move className="h-4 w-4 mr-2" />
                          Move
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          onClick={() => onDelete?.(file.id)}
                          className="text-red-600"
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
