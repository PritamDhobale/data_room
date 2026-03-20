'use client';

import { useDiligence } from '@/hooks/useDiligence';
import { useParams } from 'next/navigation';
import { useMemo, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { StatusChip } from '@/components/StatusChip';
import { Textarea } from '@/components/ui/textarea';
import { getVisibleDocumentsForRequest } from '@/lib/visibilityRules';
import Link from 'next/link';

export default function ClientRequestDetailPage() {
  const { id } = useParams();
  const { requests, documents, updateRequest, updateRequestStatus, addActivity } = useDiligence();
  const [showSuccess, setShowSuccess] = useState(false);
  const [narrativeInput, setNarrativeInput] = useState('');

  const request = useMemo(
    () => requests.find((r) => r.id === id && r.clientVisible),
    [requests, id]
  );

  const visibleLinkedDocs = useMemo(() => {
    if (!request) return [];
    return getVisibleDocumentsForRequest(request, documents);
  }, [request, documents]);

  if (!request) {
    return (
      <div className="p-6 text-center">
        <p className="text-slate-600">Request not found</p>
        <Link href="/requests/client">
          <Button className="mt-4">Back to Requests</Button>
        </Link>
      </div>
    );
  }

  const handleSubmit = () => {
    // Simulate submission
    updateRequest(request.id, { narrativeResponse: narrativeInput });
    updateRequestStatus(request.id, 'Submitted', 'Client submitted response');
    addActivity({
      id: `ACT-${Date.now()}`,
      timestamp: new Date().toISOString(),
      user: 'Client',
      action: 'Submitted narrative response',
      requestId: request.id,
      requestName: request.name,
      details: 'Client submitted response for review',
    });
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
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
        </div>
        <Link href="/requests/client">
          <Button variant="outline">← Back</Button>
        </Link>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Instructions */}
          <Card className="p-6 bg-blue-50 border-blue-200">
            <h2 className="font-semibold text-slate-900 mb-3">What's Needed</h2>
            <div className="space-y-2 text-sm text-slate-700">
              {request.responseType === 'Upload' && (
                <p>✓ Upload a file or document that addresses this request</p>
              )}
              {request.responseType === 'Narrative' && (
                <p>✓ Provide a written response explaining {request.name}</p>
              )}
              {request.responseType === 'Qualitative' && (
                <p>✓ Fill out a structured form with specific answers</p>
              )}
              {request.responseType === 'Both' && (
                <div>
                  <p>✓ Upload a file AND provide a written explanation</p>
                  <p>• You can do one or both</p>
                  <p>• Already uploaded files can be attached instead of re-uploading</p>
                </div>
              )}
            </div>
          </Card>

          {/* Details */}
          <Card className="p-6">
            <h2 className="font-semibold text-slate-900 mb-4">Details</h2>
            <div className="space-y-4 text-sm">
              <div>
                <p className="text-slate-600 mb-1 font-medium">Category</p>
                <p className="text-slate-900">{request.category}</p>
              </div>
              <div>
                <p className="text-slate-600 mb-1 font-medium">Subcategory</p>
                <p className="text-slate-900">{request.subcategory}</p>
              </div>
              <div>
                <p className="text-slate-600 mb-1 font-medium">Due Date</p>
                <p className="text-slate-900">
                  {new Date(request.dueDate).toLocaleDateString()}
                </p>
              </div>
              {request.description && (
                <div>
                  <p className="text-slate-600 mb-1 font-medium">Description</p>
                  <p className="text-slate-900">{request.description}</p>
                </div>
              )}
            </div>
          </Card>

          {/* Linked Documents */}
          {visibleLinkedDocs.length > 0 && (
            <Card className="p-6">
              <h2 className="font-semibold text-slate-900 mb-4">
                📎 Already Uploaded Files ({visibleLinkedDocs.length})
              </h2>
              <p className="text-sm text-slate-600 mb-4">
                These files have already been uploaded and linked to this request. You can reference them or attach additional documents.
              </p>
              <div className="space-y-2">
                {visibleLinkedDocs.map((doc) => (
                  <div key={doc.id} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200">
                    <span className="text-lg">📄</span>
                    <div className="flex-1">
                      <p className="font-medium text-slate-900 text-sm">{doc.name}</p>
                      <p className="text-xs text-slate-500">
                        Uploaded {new Date(doc.uploadedAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* Response Section */}
          <Card className="p-6">
            {request.responseType === 'Upload' || request.responseType === 'Both' ? (
              <div className="mb-6">
                <h3 className="font-semibold text-slate-900 mb-3">📤 Upload File</h3>
                <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center hover:border-blue-400 transition cursor-pointer">
                  <p className="text-sm text-slate-600">Drag files here or click to upload</p>
                  <Button variant="outline" size="sm" className="mt-3">
                    Choose Files
                  </Button>
                </div>
              </div>
            ) : null}

            {request.responseType === 'Narrative' || request.responseType === 'Both' ? (
              <div>
                <h3 className="font-semibold text-slate-900 mb-3">✍️ Written Response</h3>
                <Textarea
                  placeholder="Enter your response here..."
                  value={narrativeInput}
                  onChange={(e) => setNarrativeInput(e.target.value)}
                  className="min-h-40"
                />
                <p className="text-xs text-slate-600 mt-2">
                  Be clear and specific in your response
                </p>
              </div>
            ) : null}
          </Card>

          {/* Submit Button */}
          {request.status !== 'Completed' && (
            <Button
              onClick={handleSubmit}
              disabled={
                !narrativeInput && request.responseType === 'Narrative'
              }
              className="w-full bg-green-600 hover:bg-green-700 text-white py-3 font-semibold"
            >
              Submit Response
            </Button>
          )}

          {/* Success Message */}
          {showSuccess && (
            <Card className="p-4 bg-green-50 border-green-200">
              <p className="text-sm text-green-800 font-medium">
                ✓ Response submitted successfully! Admin will review shortly.
              </p>
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Status */}
          <Card className="p-4 bg-slate-50">
            <h3 className="font-semibold text-slate-900 mb-2 text-sm">Status</h3>
            <StatusChip status={request.status} size="lg" />
            <p className="text-xs text-slate-600 mt-2">
              {request.status === 'Not Started' && 'Ready for your response'}
              {request.status === 'In Progress' && 'You are currently working on this'}
              {request.status === 'Submitted' && 'Awaiting admin review'}
              {request.status === 'Awaiting Review' && 'Under review by admin'}
              {request.status === 'Completed' && 'Complete!'}
            </p>
          </Card>

          {/* Priority */}
          <Card className="p-4">
            <h3 className="font-semibold text-slate-900 mb-2 text-sm">Priority</h3>
            <Badge
              variant={request.priority === 'Critical' ? 'destructive' : 'secondary'}
              className="w-full justify-center"
            >
              {request.priority}
            </Badge>
          </Card>

          {/* Help */}
          <Card className="p-4 bg-blue-50 border-blue-200">
            <h3 className="font-semibold text-slate-900 mb-2 text-sm">💡 Tip</h3>
            <p className="text-xs text-slate-700">
              You can save a draft by closing this page. Your response will be auto-saved.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
