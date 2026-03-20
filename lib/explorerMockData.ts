export type FolderNode = {
  name: string;
  path: string;
  children?: FolderNode[];
  fileCount?: number;
  isShared?: boolean;
};

export const ADMIN_FOLDER_TREE: FolderNode[] = [
  {
    name: 'Financial Statements',
    path: 'financial-statements',
    fileCount: 12,
    children: [
      {
        name: 'Income Statements',
        path: 'financial-statements/income-statements',
        fileCount: 4,
      },
      {
        name: 'Balance Sheets',
        path: 'financial-statements/balance-sheets',
        fileCount: 4,
      },
      {
        name: 'Cash Flow',
        path: 'financial-statements/cash-flow',
        fileCount: 4,
      },
    ],
  },
  {
    name: 'Legal Documents',
    path: 'legal-documents',
    fileCount: 18,
    children: [
      {
        name: 'Contracts',
        path: 'legal-documents/contracts',
        fileCount: 8,
      },
      {
        name: 'Agreements',
        path: 'legal-documents/agreements',
        fileCount: 6,
      },
      {
        name: 'Litigation',
        path: 'legal-documents/litigation',
        fileCount: 4,
      },
    ],
  },
  {
    name: 'Tax Returns',
    path: 'tax-returns',
    fileCount: 5,
    children: [
      {
        name: '2024',
        path: 'tax-returns/2024',
        fileCount: 2,
      },
      {
        name: '2023',
        path: 'tax-returns/2023',
        fileCount: 3,
      },
    ],
  },
  {
    name: 'HR & Compliance',
    path: 'hr-compliance',
    fileCount: 8,
    children: [
      {
        name: 'Employee Records',
        path: 'hr-compliance/employee-records',
        fileCount: 3,
      },
      {
        name: 'Policies',
        path: 'hr-compliance/policies',
        fileCount: 3,
      },
      {
        name: 'Certifications',
        path: 'hr-compliance/certifications',
        fileCount: 2,
      },
    ],
  },
  {
    name: 'IT & Operations',
    path: 'it-operations',
    fileCount: 7,
    children: [
      {
        name: 'Infrastructure',
        path: 'it-operations/infrastructure',
        fileCount: 3,
      },
      {
        name: 'Security',
        path: 'it-operations/security',
        fileCount: 2,
      },
      {
        name: 'Systems',
        path: 'it-operations/systems',
        fileCount: 2,
      },
    ],
  },
];

export const CLIENT_FOLDER_TREE: FolderNode[] = [
  {
    name: 'Shared Financial Data',
    path: 'shared-financials',
    fileCount: 8,
    isShared: true,
    children: [
      {
        name: 'Recent',
        path: 'shared-financials/recent',
        fileCount: 4,
      },
      {
        name: 'Archived',
        path: 'shared-financials/archived',
        fileCount: 4,
      },
    ],
  },
  {
    name: 'Key Documents',
    path: 'key-documents',
    fileCount: 6,
    isShared: true,
  },
  {
    name: 'Contracts',
    path: 'contracts',
    fileCount: 3,
    isShared: true,
  },
];
