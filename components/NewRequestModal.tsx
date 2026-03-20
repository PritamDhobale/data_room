'use client';

import { useState } from 'react';
import { useDiligence } from '@/hooks/useDiligence';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Category, Priority, ResponseType, RequestStatus } from '@/lib/types';

const CATEGORIES: Category[] = ['Finance', 'M&A', 'Legal', 'Insurance', 'IT', 'Tax', 'HR'];
const RESPONSE_TYPES: ResponseType[] = ['Upload', 'Narrative', 'Qualitative', 'Both'];
const PRIORITIES: Priority[] = ['Critical', 'Important'];

interface NewRequestModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: {
    name: string;
    category: Category;
    responseType: ResponseType;
    priority: Priority;
    description: string;
    clientVisible: boolean;
  }) => void;
}

export function NewRequestModal({ open, onOpenChange, onSubmit }: NewRequestModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    category: 'Finance' as Category,
    responseType: 'Upload' as ResponseType,
    priority: 'Important' as Priority,
    description: '',
    clientVisible: true,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (field: string, value: unknown) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Request name is required';
    if (!formData.category) newErrors.category = 'Category is required';
    if (!formData.responseType) newErrors.responseType = 'Response type is required';
    if (!formData.priority) newErrors.priority = 'Priority is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      onSubmit(formData);
      setFormData({
        name: '',
        category: 'Finance',
        responseType: 'Upload',
        priority: 'Important',
        description: '',
        clientVisible: true,
      });
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Create New Request</DialogTitle>
          <DialogDescription>
            Add a new diligence request to the deal. It will be available for clients to respond to.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Request Name */}
          <div className="space-y-2">
            <Label htmlFor="name">Request Name *</Label>
            <Input
              id="name"
              placeholder="e.g., Financial Statements 2023"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              className={errors.name ? 'border-red-500' : ''}
            />
            {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
          </div>

          {/* Category */}
          <div className="space-y-2">
            <Label htmlFor="category">Category *</Label>
            <select
              id="category"
              value={formData.category}
              onChange={(e) => handleChange('category', e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            {errors.category && <p className="text-sm text-red-500">{errors.category}</p>}
          </div>

          {/* Response Type */}
          <div className="space-y-2">
            <Label htmlFor="responseType">Response Type *</Label>
            <select
              id="responseType"
              value={formData.responseType}
              onChange={(e) => handleChange('responseType', e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {RESPONSE_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            {errors.responseType && <p className="text-sm text-red-500">{errors.responseType}</p>}
          </div>

          {/* Priority */}
          <div className="space-y-2">
            <Label htmlFor="priority">Priority *</Label>
            <select
              id="priority"
              value={formData.priority}
              onChange={(e) => handleChange('priority', e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {PRIORITIES.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
            {errors.priority && <p className="text-sm text-red-500">{errors.priority}</p>}
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <textarea
              id="description"
              placeholder="Add any details or instructions for the client..."
              value={formData.description}
              onChange={(e) => handleChange('description', e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none h-24"
            />
          </div>

          {/* Client Visible */}
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="clientVisible"
              checked={formData.clientVisible}
              onChange={(e) => handleChange('clientVisible', e.target.checked)}
              className="w-4 h-4 rounded border-slate-300"
            />
            <Label htmlFor="clientVisible" className="cursor-pointer">
              Client visible
            </Label>
          </div>
        </div>

        <div className="flex gap-2 justify-end pt-4">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>
            Create Request
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
