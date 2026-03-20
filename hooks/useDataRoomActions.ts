'use client';

import { useCallback, useState } from 'react';
import { useDiligence } from './useDiligence';
import { Document } from '@/lib/types';

export function useDataRoomActions() {
  const { documents, setDocuments, addActivity } = useDiligence();
  const [clipboard, setClipboard] = useState<Document | null>(null);
  const [selectedPath, setSelectedPath] = useState('');

  const createFolder = useCallback(
    (folderPath: string, folderName: string) => {
      const timestamp = new Date().toISOString();
      addActivity({
        id: `ACT-${Date.now()}`,
        timestamp,
        user: 'Admin',
        action: 'Folder created',
        requestId: undefined,
        requestName: undefined,
        details: `New folder created: ${folderPath}/${folderName}`,
      });
    },
    [addActivity]
  );

  const uploadFile = useCallback(
    (file: { name: string; type: string }, targetFolder: string) => {
      const newDoc: Document = {
        id: `DOC-${Date.now()}`,
        name: file.name,
        fileType: file.type.split('/').pop() || 'file',
        folder: targetFolder,
        visibility: 'Internal Only',
        uploadedBy: 'Admin',
        uploadedAt: new Date().toISOString(),
        linkedRequests: [],
        size: Math.floor(Math.random() * 5000) + 100,
      };

      setDocuments((prev) => [...prev, newDoc]);
      addActivity({
        id: `ACT-${Date.now()}`,
        timestamp: new Date().toISOString(),
        user: 'Admin',
        action: 'File uploaded',
        requestId: undefined,
        requestName: undefined,
        details: `File uploaded: ${file.name} to ${targetFolder}`,
      });

      return newDoc;
    },
    [setDocuments, addActivity]
  );

  const deleteDocument = useCallback(
    (docId: string) => {
      const doc = documents.find((d) => d.id === docId);
      if (!doc) return;

      setDocuments((prev) => prev.filter((d) => d.id !== docId));
      addActivity({
        id: `ACT-${Date.now()}`,
        timestamp: new Date().toISOString(),
        user: 'Admin',
        action: 'File deleted',
        requestId: undefined,
        requestName: undefined,
        details: `File deleted: ${doc.name}`,
      });
    },
    [documents, setDocuments, addActivity]
  );

  const copyDocument = useCallback((docId: string) => {
    const doc = documents.find((d) => d.id === docId);
    if (doc) {
      setClipboard(doc);
    }
  }, [documents]);

  const moveDocument = useCallback(
    (docId: string, targetFolder: string) => {
      setDocuments((prev) =>
        prev.map((doc) =>
          doc.id === docId ? { ...doc, folder: targetFolder } : doc
        )
      );
      const doc = documents.find((d) => d.id === docId);
      if (doc) {
        addActivity({
          id: `ACT-${Date.now()}`,
          timestamp: new Date().toISOString(),
          user: 'Admin',
          action: 'File moved',
          requestId: undefined,
          requestName: undefined,
          details: `File moved: ${doc.name} to ${targetFolder}`,
        });
      }
    },
    [documents, setDocuments, addActivity]
  );

  const renameDocument = useCallback(
    (docId: string, newName: string) => {
      setDocuments((prev) =>
        prev.map((doc) =>
          doc.id === docId ? { ...doc, name: newName } : doc
        )
      );
      addActivity({
        id: `ACT-${Date.now()}`,
        timestamp: new Date().toISOString(),
        user: 'Admin',
        action: 'File renamed',
        requestId: undefined,
        requestName: undefined,
        details: `File renamed to: ${newName}`,
      });
    },
    [setDocuments, addActivity]
  );

  const toggleVisibility = useCallback(
    (docId: string) => {
      setDocuments((prev) =>
        prev.map((doc) =>
          doc.id === docId
            ? {
                ...doc,
                visibility:
                  doc.visibility === 'Internal Only'
                    ? 'Client Visible'
                    : 'Internal Only',
              }
            : doc
        )
      );
    },
    [setDocuments]
  );

  return {
    clipboard,
    selectedPath,
    setSelectedPath,
    createFolder,
    uploadFile,
    deleteDocument,
    copyDocument,
    moveDocument,
    renameDocument,
    toggleVisibility,
  };
}
