'use client';

import React, { useState, useCallback } from 'react';
import { DiligenceContext, DiligenceContextType } from '@/lib/context';
import { MOCK_REQUESTS, MOCK_DOCUMENTS, MOCK_DOCUMENTS_ADDITIONAL, MOCK_ACTIVITIES, CURRENT_DEAL } from '@/lib/mockData';
import { Request, Document, ActivityEntry, UserRole, RequestStatus, Category, ResponseType, Priority } from '@/lib/types';
import { validateStatusTransition } from '@/lib/statusTransition';

export default function DiligenceProvider({ children }: { children: React.ReactNode }) {
  const [userRole, setUserRole] = useState<UserRole | null>(null);
  const [requests, setRequests] = useState<Request[]>(MOCK_REQUESTS);
  const [documents, setDocuments] = useState<Document[]>([
    ...MOCK_DOCUMENTS,
    ...MOCK_DOCUMENTS_ADDITIONAL,
  ]);
  const [activities, setActivities] = useState<ActivityEntry[]>(MOCK_ACTIVITIES);

  const addActivity = useCallback((activity: ActivityEntry) => {
    setActivities((prev) => [activity, ...prev]);
  }, []);

  const updateRequest = useCallback((requestId: string, updates: Partial<Request>) => {
    setRequests((prev) =>
      prev.map((req) =>
        req.id === requestId
          ? {
              ...req,
              ...updates,
              lastUpdated: new Date().toISOString(),
            }
          : req
      )
    );
  }, []);

  const updateRequestStatus = useCallback(
    (requestId: string, newStatus: RequestStatus, reason?: string) => {
      const request = requests.find((r) => r.id === requestId);
      if (!request) return;

      // Validate transition
      const validation = validateStatusTransition(request.status, newStatus);
      if (!validation.valid) {
        console.error(`[v0] Invalid status transition: ${validation.reason}`);
        return;
      }

      // Update request
      const oldStatus = request.status;
      updateRequest(requestId, {
        status: newStatus,
        isOverdue: newStatus === 'Completed' ? false : request.isOverdue,
      });

      // Create activity entry
      const timestamp = new Date().toISOString();
      addActivity({
        id: `ACT-${Date.now()}`,
        timestamp,
        user: 'Admin',
        action: 'Status changed',
        requestId,
        requestName: request.name,
        details: `Status: ${oldStatus} → ${newStatus}${reason ? ` (${reason})` : ''}`,
      });
    },
    [requests, updateRequest, addActivity]
  );

  const addRequest = useCallback(
    (data: {
      name: string;
      category: Category;
      responseType: ResponseType;
      priority: Priority;
      description: string;
      clientVisible: boolean;
    }) => {
      const newRequest: Request = {
        id: `${data.category.substring(0, 3).toUpperCase()}-${Math.floor(Math.random() * 10000)}`,
        name: data.name,
        category: data.category,
        subcategory: 'New Request',
        responseType: data.responseType,
        priority: data.priority,
        status: 'Not Started',
        clientVisible: data.clientVisible,
        description: data.description,
        dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
        linkedDocuments: [],
        isOverdue: false,
        createdAt: new Date().toISOString(),
        lastUpdated: new Date().toISOString(),
      };

      setRequests((prev) => [...prev, newRequest]);

      // Log activity
      addActivity({
        id: `ACT-${Date.now()}`,
        timestamp: new Date().toISOString(),
        user: 'Admin',
        action: 'Request created',
        requestId: newRequest.id,
        requestName: newRequest.name,
        details: `New request created: ${newRequest.name}`,
      });
    },
    [addActivity]
  );

  const value: DiligenceContextType = {
    userRole,
    setUserRole,
    requests,
    setRequests,
    updateRequest,
    updateRequestStatus,
    addRequest,
    documents,
    setDocuments,
    activities,
    addActivity,
    currentDeal: CURRENT_DEAL,
  };

  return (
    <DiligenceContext.Provider value={value}>
      {children}
    </DiligenceContext.Provider>
  );
}
