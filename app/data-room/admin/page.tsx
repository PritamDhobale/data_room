'use client';

import { useDiligence } from '@/hooks/useDiligence';
import ExplorerLayoutEnhanced from '@/components/ExplorerLayoutEnhanced';
import { ADMIN_FOLDER_TREE } from '@/lib/explorerMockData';

export default function DataRoomAdmin() {
  const { documents } = useDiligence();

  return (
    <ExplorerLayoutEnhanced
      folders={ADMIN_FOLDER_TREE}
      documents={documents}
      isAdmin={true}
      title="Data Room"
    />
  );
}
