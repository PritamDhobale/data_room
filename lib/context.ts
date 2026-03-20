import { createContext } from 'react';
import { Request, Document, ActivityEntry, UserRole, RequestStatus, Category, ResponseType, Priority } from './types';

export interface DiligenceContextType {
  // Current user state
  userRole: UserRole | null;
  setUserRole: (role: UserRole) => void;

  // Request state (single source of truth)
  requests: Request[];
  setRequests: (requests: Request[] | ((prev: Request[]) => Request[])) => void;
  
  // Update single request atomically
  updateRequest: (requestId: string, updates: Partial<Request>) => void;
  
  // Update request status with validation and activity logging
  updateRequestStatus: (requestId: string, newStatus: RequestStatus, reason?: string) => void;

  // Add new request
  addRequest: (data: {
    name: string;
    category: Category;
    responseType: ResponseType;
    priority: Priority;
    description: string;
    clientVisible: boolean;
  }) => void;

  // Document state
  documents: Document[];
  setDocuments: (documents: Document[] | ((prev: Document[]) => Document[])) => void;

  // Activity feed (automatically populated)
  activities: ActivityEntry[];
  addActivity: (activity: ActivityEntry) => void;

  // Current deal context
  currentDeal: {
    id: string;
    name: string;
    company: string;
    dealType: string;
  };
}

export const DiligenceContext = createContext<DiligenceContextType | null>(null);
