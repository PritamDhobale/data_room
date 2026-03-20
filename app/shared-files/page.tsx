'use client';

import { useDiligence } from '@/hooks/useDiligence';
import { useMemo } from 'react';
import ExplorerLayoutEnhanced from '@/components/ExplorerLayoutEnhanced';
import { CLIENT_FOLDER_TREE } from '@/lib/explorerMockData';
import { filterDocumentsByRole } from '@/lib/visibilityRules';

export default function SharedFilesPage() {
  const { documents, userRole } = useDiligence();

  // Only show client-visible documents
  const visibleDocs = useMemo(
    () => filterDocumentsByRole(documents, userRole!),
    [documents, userRole]
  );

  return (
    <ExplorerLayoutEnhanced
      folders={CLIENT_FOLDER_TREE}
      documents={visibleDocs}
      isAdmin={false}
      title="Shared Files"
    />
  );
}
