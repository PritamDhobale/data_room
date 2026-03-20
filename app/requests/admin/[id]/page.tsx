'use client';

import { useDiligence } from '@/hooks/useDiligence';
import { useParams } from 'next/navigation';
import { useMemo, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { StatusChip } from '@/components/StatusChip';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { getValidNextStatuses } from '@/lib/statusTransition';
import { getVisibleDocumentsForRequest } from '@/lib/visibilityRules';
import Link from 'next/link';

export default function RequestDetailPage() {
  const { id } = useParams();
  const { requests, documents, updateRequestStatus, updateRequest } = useDiligence();
  const [showStatusChange, setShowStatusChange] = useState(false);
  const [selectedNewStatus, setSelectedNewStatus] = useState<string>('');

  const request = useMemo(
    () => requests.find((r) => r.id === id),
    [requests, id]
  );

  const linkedDocs = useMemo(() => {
    if (!request) return [];
    return documents.filter((d) => request.linkedDocuments.includes(d.id));
  }, [request, documents]);

  if (!request) {
    return (
      <div className="p-6 text-center">
        <p className="text-slate-600">Request not found</p>
        <Link href="/requests/admin">
          <Button className="mt-4">Back to Requests</Button>
        </Link>
      </div>
    );
  }

  const validNextStatuses = getValidNextStatuses(request.status);

  const handleStatusChange = (newStatus: string) => {
    updateRequestStatus(request.id, newStatus as any, 'Admin status change');
    setShowStatusChange(false);
    setSelectedNewStatus('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <code className="text-lg font-mono bg-slate-100 px-3 py-1 rounded font-bold">
              {request.id}
            </code>
            <StatusChip status={request.status} size="lg" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">{request.name}</h1>
          <p className="text-slate-600 mt-1">{request.subcategory}</p>
        </div>
        <Link href="/requests/admin">
          <Button variant="outline">← Back</Button>
        </Link>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Details Card */}
          <Card className="p-6">
            <h2 className="font-semibold text-slate-900 mb-4">Request Details</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-slate-600 font-medium uppercase">Category</p>
                  <p className="text-sm font-medium text-slate-900">{request.category}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-600 font-medium uppercase">Priority</p>
                  <Badge variant={request.priority === 'Critical' ? 'destructive' : 'secondary'}>
                    {request.priority}
                  </Badge>
                </div>
                <div>
                  <p className="text-xs text-slate-600 font-medium uppercase">Response Type</p>
                  <Badge variant="outline">{request.responseType}</Badge>
                </div>
                <div>
                  <p className="text-xs text-slate-600 font-medium uppercase">Due Date</p>
                  <p className="text-sm font-medium text-slate-900">
                    {new Date(request.dueDate).toLocaleDateString()}
                  </p>
                </div>
              </div>

              {request.description && (
                <div className="pt-4 border-t border-slate-200">
                  <p className="text-xs text-slate-600 font-medium uppercase mb-2">Description</p>
                  <p className="text-sm text-slate-700">{request.description}</p>
                </div>
              )}
            </div>
          </Card>

          {/* Status Management */}
          <Card className="p-6 bg-blue-50 border-blue-200">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-slate-900">Current Status</h3>
                <p className="text-sm text-slate-600 mt-1">
                  {request.status}
                </p>
              </div>
              <Button
                onClick={() => setShowStatusChange(!showStatusChange)}
                className="bg-blue-600 hover:bg-blue-700"
              >
                {showStatusChange ? 'Cancel' : 'Change Status'}
              </Button>
            </div>

            {showStatusChange && validNextStatuses.length > 0 && (
              <div className="mt-4 pt-4 border-t border-blue-200 space-y-2">
                <p className="text-xs text-slate-600 font-medium">Next Status:</p>
                <div className="flex flex-wrap gap-2">
                  {validNextStatuses.map((status) => (
                    <Button
                      key={status}
                      variant="outline"
                      size="sm"
                      onClick={() => handleStatusChange(status)}
                      className={selectedNewStatus === status ? 'ring-2 ring-blue-600' : ''}
                    >
                      {status}
                    </Button>
                  ))}
                </div>
              </div>
            )}
          </Card>

          {/* Response Sections */}
          {request.responseType === 'Upload' || request.responseType === 'Both' ? (
            <Card className="p-6">
              <h3 className="font-semibold text-slate-900 mb-4">📄 File Upload</h3>
              <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center hover:border-blue-400 transition cursor-pointer">
                <p className="text-sm text-slate-600">Drag files here or click to upload</p>
                <Button variant="outline" size="sm" className="mt-3">
                  Choose Files
                </Button>
              </div>
              <p className="text-xs text-slate-500 mt-3">
                Files can be attached to multiple requests. System will warn if duplicate exists.
              </p>
            </Card>
          ) : null}

          {request.responseType === 'Narrative' || request.responseType === 'Both' ? (
            <Card className="p-6">
              <h3 className="font-semibold text-slate-900 mb-4">✍️ Narrative Response</h3>
              <Textarea
                placeholder="Enter narrative response..."
                value={request.narrativeResponse || ''}
                onChange={(e) => updateRequest(request.id, { narrativeResponse: e.target.value })}
                className="min-h-32"
              />
              <p className="text-xs text-slate-500 mt-2">
                Admin can enter response on behalf of client or wait for client submission
              </p>
            </Card>
          ) : null}

          {/* Linked Documents */}
          <Card className="p-6">
            <h3 className="font-semibold text-slate-900 mb-4">
              📎 Linked Documents ({linkedDocs.length})
            </h3>
            {linkedDocs.length === 0 ? (
              <p className="text-sm text-slate-600 italic">No documents linked yet</p>
            ) : (
              <div className="space-y-2">
                {linkedDocs.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-200"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-lg">📄</span>
                      <div>
                        <p className="font-medium text-slate-900 text-sm">{doc.name}</p>
                        <p className="text-xs text-slate-500">
                          {doc.uploadedBy} • {new Date(doc.uploadedAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <Badge
                      variant={doc.visibility === 'Client Visible' ? 'secondary' : 'destructive'}
                      className="text-xs"
                    >
                      {doc.visibility}
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Visibility */}
          <Card className="p-4 bg-slate-50">
            <h3 className="font-semibold text-slate-900 mb-3 text-sm">Client Visibility</h3>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-700">
                {request.clientVisible ? '✓ Visible' : '✕ Hidden'}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  updateRequest(request.id, { clientVisible: !request.clientVisible })
                }
              >
                Toggle
              </Button>
            </div>
            <p className="text-xs text-slate-600 mt-2">
              {request.clientVisible
                ? 'Client can see this request'
                : 'Client cannot see this request'}
            </p>
          </Card>

          {/* Quick Info */}
          <Card className="p-4">
            <h3 className="font-semibold text-slate-900 mb-3 text-sm">Quick Info</h3>
            <div className="space-y-2 text-xs">
              <div>
                <p className="text-slate-600">Assigned To:</p>
                <p className="font-medium text-slate-900">{request.assignedTo || 'Unassigned'}</p>
              </div>
              <div>
                <p className="text-slate-600">Created:</p>
                <p className="font-medium text-slate-900">
                  {new Date(request.createdAt).toLocaleDateString()}
                </p>
              </div>
              <div>
                <p className="text-slate-600">Last Updated:</p>
                <p className="font-medium text-slate-900">
                  {new Date(request.lastUpdated).toLocaleDateString()}
                </p>
              </div>
            </div>
          </Card>

          {/* Actions */}
          <Card className="p-4 space-y-2">
            <Button variant="outline" size="sm" className="w-full text-xs">
              Send Reminder
            </Button>
            <Button variant="outline" size="sm" className="w-full text-xs">
              Export Request
            </Button>
            <Button
              variant="destructive"
              size="sm"
              className="w-full text-xs"
              onClick={() => updateRequest(request.id, { isBlocked: !request.isBlocked })}
            >
              {request.isBlocked ? 'Unblock' : 'Block Request'}
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
