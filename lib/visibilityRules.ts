import { Request, Document, UserRole } from './types';

/**
 * Check if a user can view a request
 */
export function canViewRequest(request: Request, userRole: UserRole): boolean {
  if (userRole === 'admin') {
    return true; // Admins see all requests
  }
  // Clients only see requests marked as clientVisible
  return request.clientVisible;
}

/**
 * Check if a user can view a document
 */
export function canViewDocument(doc: Document, userRole: UserRole): boolean {
  if (userRole === 'admin') {
    return true; // Admins see all documents
  }
  // Clients only see client-visible documents
  return doc.visibility === 'Client Visible';
}

/**
 * Filter requests based on user role
 */
export function filterRequestsByRole(requests: Request[], userRole: UserRole): Request[] {
  return requests.filter((req) => canViewRequest(req, userRole));
}

/**
 * Filter documents based on user role
 */
export function filterDocumentsByRole(documents: Document[], userRole: UserRole): Document[] {
  return documents.filter((doc) => canViewDocument(doc, userRole));
}

/**
 * Get requests visible to client for a specific document
 */
export function getVisibleRequestsForDocument(doc: Document, requests: Request[]): Request[] {
  return requests.filter((req) => doc.linkedRequests.includes(req.id) && req.clientVisible);
}

/**
 * Get all documents linked to a request that are visible to a specific role
 */
export function getVisibleDocumentsForRequest(
  request: Request,
  documents: Document[],
  userRole: UserRole
): Document[] {
  return documents.filter(
    (doc) =>
      request.linkedDocuments.includes(doc.id) && canViewDocument(doc, userRole)
  );
}
