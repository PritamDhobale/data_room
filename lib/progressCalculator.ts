import { Request, Category } from './types';

/**
 * Calculate overall progress across all requests
 */
export function calculateOverallProgress(requests: Request[]): number {
  if (requests.length === 0) return 0;
  const completed = requests.filter((r) => r.status === 'Completed').length;
  return Math.round((completed / requests.length) * 100);
}

/**
 * Calculate progress for a specific category
 */
export function calculateCategoryProgress(requests: Request[], category: Category): number {
  const categoryRequests = requests.filter((r) => r.category === category);
  if (categoryRequests.length === 0) return 0;
  const completed = categoryRequests.filter((r) => r.status === 'Completed').length;
  return Math.round((completed / categoryRequests.length) * 100);
}

/**
 * Get category progress details
 */
export function getCategoryProgressDetails(
  requests: Request[],
  category: Category
): {
  total: number;
  completed: number;
  inProgress: number;
  notStarted: number;
  awaitingReview: number;
  blocked: number;
  overdue: number;
  percentage: number;
} {
  const categoryRequests = requests.filter((r) => r.category === category);
  return {
    total: categoryRequests.length,
    completed: categoryRequests.filter((r) => r.status === 'Completed').length,
    inProgress: categoryRequests.filter((r) => r.status === 'In Progress').length,
    notStarted: categoryRequests.filter((r) => r.status === 'Not Started').length,
    awaitingReview: categoryRequests.filter((r) => r.status === 'Awaiting Review').length,
    blocked: categoryRequests.filter((r) => r.status === 'Blocked').length,
    overdue: categoryRequests.filter((r) => r.isOverdue).length,
    percentage: calculateCategoryProgress(requests, category),
  };
}

/**
 * Get dashboard KPI metrics
 */
export function getKPIMetrics(requests: Request[], documents: { visibility: string }[]) {
  return {
    totalRequests: requests.length,
    completed: requests.filter((r) => r.status === 'Completed').length,
    inProgress: requests.filter((r) => r.status === 'In Progress').length,
    awaitingReview: requests.filter((r) => r.status === 'Awaiting Review').length,
    notStarted: requests.filter((r) => r.status === 'Not Started').length,
    overdue: requests.filter((r) => r.isOverdue).length,
    blocked: requests.filter((r) => r.status === 'Blocked').length,
    documentCount: documents.length,
    clientVisibleDocs: documents.filter((d) => d.visibility === 'Client Visible').length,
    internalOnlyDocs: documents.filter((d) => d.visibility === 'Internal Only').length,
  };
}
