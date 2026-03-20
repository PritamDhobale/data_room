'use client';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useState } from 'react';

// Mock reminders data
const MOCK_REMINDERS = [
  {
    id: 'REM-001',
    name: 'Daily Overdue Critical',
    frequency: 'Daily',
    nextSend: '2024-01-15 09:00 AM',
    recipients: ['admin@project.com'],
    status: 'Active',
    sentCount: 12,
  },
  {
    id: 'REM-002',
    name: 'Weekly Finance Check-in',
    frequency: 'Weekly',
    nextSend: '2024-01-19 10:00 AM',
    recipients: ['finance@project.com'],
    status: 'Active',
    sentCount: 8,
  },
];

export default function RemindersAdmin() {
  const [showCreateForm, setShowCreateForm] = useState(false);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-slate-900">Reminder Center</h1>
        <Button
          onClick={() => setShowCreateForm(!showCreateForm)}
          className="bg-blue-600 hover:bg-blue-700"
        >
          + Create Reminder
        </Button>
      </div>

      {/* Create Form */}
      {showCreateForm && (
        <Card className="p-6 bg-blue-50 border-blue-200">
          <h2 className="font-semibold text-slate-900 mb-4">New Reminder Rule</h2>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-slate-700">Reminder Name</label>
              <input
                type="text"
                placeholder="e.g., Daily Tax Overdue"
                className="mt-1 w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700">Frequency</label>
              <select className="mt-1 w-full px-3 py-2 border border-slate-200 rounded-lg text-sm">
                <option>One-time</option>
                <option>Daily</option>
                <option>Every 3 days</option>
                <option>Weekly</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700">Filter By</label>
              <div className="mt-2 space-y-2">
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded" />
                  <span className="text-sm">Overdue Only</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded" defaultChecked />
                  <span className="text-sm">Critical Priority Only</span>
                </label>
              </div>
            </div>
            <div className="flex gap-2">
              <Button className="bg-blue-600 hover:bg-blue-700">Create</Button>
              <Button
                variant="outline"
                onClick={() => setShowCreateForm(false)}
              >
                Cancel
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Reminder Rules */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Active Reminders</h2>
        <div className="space-y-3">
          {MOCK_REMINDERS.map((reminder) => (
            <div
              key={reminder.id}
              className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-200"
            >
              <div>
                <h3 className="font-semibold text-slate-900">{reminder.name}</h3>
                <p className="text-xs text-slate-600 mt-1">
                  {reminder.frequency} • Next: {reminder.nextSend}
                </p>
                <div className="mt-2 flex gap-2">
                  <Badge variant="secondary" className="text-xs">
                    {reminder.recipients.length} recipient(s)
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    Sent {reminder.sentCount}x
                  </Badge>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge className="bg-green-100 text-green-800">Active</Badge>
                <Button variant="outline" size="sm" className="text-xs">
                  Edit
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Stats */}
      <div className="grid lg:grid-cols-3 gap-4">
        <Card className="p-4">
          <p className="text-sm text-slate-600">Total Reminders</p>
          <p className="text-2xl font-bold text-slate-900 mt-2">
            {MOCK_REMINDERS.length}
          </p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-slate-600">Total Sent</p>
          <p className="text-2xl font-bold text-slate-900 mt-2">
            {MOCK_REMINDERS.reduce((sum, r) => sum + r.sentCount, 0)}
          </p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-slate-600">Next Scheduled</p>
          <p className="text-2xl font-bold text-slate-900 mt-2">Today</p>
        </Card>
      </div>
    </div>
  );
}
