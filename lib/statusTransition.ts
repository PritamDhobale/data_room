import { RequestStatus } from './types';

// Valid transitions for request status
const VALID_TRANSITIONS: Record<RequestStatus, RequestStatus[]> = {
  'Not Started': ['In Progress', 'Blocked'],
  'In Progress': ['Submitted', 'Blocked'],
  'Submitted': ['Awaiting Review', 'In Progress', 'Blocked'],
  'Awaiting Review': ['Completed', 'In Progress', 'Blocked'],
  'Completed': ['Blocked'], // Can only go to blocked after completion (rare)
  'Blocked': ['In Progress', 'Not Started'],
  'Overdue': ['In Progress', 'Submitted', 'Awaiting Review', 'Completed'],
};

/**
 * Validate if a status transition is allowed
 */
export function validateStatusTransition(
  fromStatus: RequestStatus,
  toStatus: RequestStatus
): { valid: boolean; reason?: string } {
  if (fromStatus === toStatus) {
    return { valid: true };
  }

  const allowedTransitions = VALID_TRANSITIONS[fromStatus];
  if (!allowedTransitions || !allowedTransitions.includes(toStatus)) {
    return {
      valid: false,
      reason: `Cannot transition from "${fromStatus}" to "${toStatus}"`,
    };
  }

  return { valid: true };
}

/**
 * Get the next logical status based on action
 */
export function getNextStatus(
  currentStatus: RequestStatus,
  action: 'upload' | 'narrative_submit' | 'qualitative_submit' | 'review' | 'approve' | 'request_changes' | 'complete'
): RequestStatus {
  switch (action) {
    case 'upload':
    case 'narrative_submit':
    case 'qualitative_submit':
      return currentStatus === 'Not Started' ? 'In Progress' : currentStatus;
    case 'review':
      return currentStatus === 'Submitted' ? 'Awaiting Review' : currentStatus;
    case 'approve':
    case 'complete':
      return 'Completed';
    case 'request_changes':
      return 'In Progress';
    default:
      return currentStatus;
  }
}

/**
 * Get all valid next statuses for a given status
 */
export function getValidNextStatuses(currentStatus: RequestStatus): RequestStatus[] {
  return VALID_TRANSITIONS[currentStatus] || [];
}

/**
 * Check if a request is in a final state
 */
export function isFinalStatus(status: RequestStatus): boolean {
  return status === 'Completed' || status === 'Blocked';
}
