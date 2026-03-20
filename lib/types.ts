// Request Status Types
export type RequestStatus = 'Not Started' | 'In Progress' | 'Submitted' | 'Awaiting Review' | 'Completed' | 'Blocked' | 'Overdue';
export type ResponseType = 'Upload' | 'Narrative' | 'Qualitative' | 'Both';
export type Priority = 'Critical' | 'Important';
export type Category = 'Finance' | 'M&A' | 'Legal' | 'Insurance' | 'IT' | 'Tax' | 'HR';
export type DocumentVisibility = 'Internal Only' | 'Client Visible';
export type ReminderFrequency = 'One-time' | 'Daily' | 'Every 3 days' | 'Weekly';
export type UserRole = 'admin' | 'client';

// Request Item
export interface Request {
  id: string;
  number: number;
  name: string;
  category: Category;
  subcategory: string;
  responseType: ResponseType;
  priority: Priority;
  status: RequestStatus;
  isOverdue?: boolean;
  isBlocked?: boolean;
  description?: string;
  dueDate: string;
  assignedTo?: string;
  clientVisible: boolean;
  documentCount: number;
  linkedDocuments: string[]; // document IDs
  narrativeResponse?: string;
  qualitativeResponse?: Record<string, any>;
  lastUpdated: string;
  createdAt: string;
  templateId?: string;
}

// Document
export interface Document {
  id: string;
  name: string;
  fileType: string;
  uploadedBy: string;
  uploadedAt: string;
  folder: string;
  visibility: DocumentVisibility;
  linkedRequests: string[]; // request IDs
  version: number;
  fileSize?: string;
}

// Activity Feed
export interface ActivityEntry {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  requestId?: string;
  requestName?: string;
  documentId?: string;
  documentName?: string;
  details?: string;
}

// Reminder
export interface Reminder {
  id: string;
  name: string;
  frequency: ReminderFrequency;
  nextSendDate: string;
  filters: {
    categories?: Category[];
    statuses?: RequestStatus[];
    priorities?: Priority[];
    isOverdueOnly?: boolean;
    isCriticalOnly?: boolean;
  };
  recipients: string[];
  emailPreview: string;
  isActive: boolean;
  sentCount: number;
  createdAt: string;
}

// Deal/Project
export interface Deal {
  id: string;
  name: string;
  company: string;
  dealType: 'Sell-Side' | 'Buy-Side';
  createdAt: string;
  updatedAt: string;
}

// Template
export interface RequestTemplate {
  id: string;
  name: string;
  description: string;
  requests: Omit<Request, 'id' | 'status' | 'linkedDocuments' | 'documentCount' | 'lastUpdated' | 'createdAt'>[];
  createdAt: string;
}
