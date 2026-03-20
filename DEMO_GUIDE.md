# M&A Diligence Platform - Interactive Demo Guide

## Overview

This is a fully clickable prototype of a live diligence workspace designed for M&A transactions. It combines request-driven tracking with document management, replacing email + Excel workflows.

**Product Positioning:** This is NOT a simple document storage page. It's a live collaboration platform where:
- Brokers/Admins create and manage request lists
- Clients/Sellers respond directly in the platform
- Status and progress update in real-time
- Documents are attached to specific requests (not just filed away)

---

## Quick Start

1. **Login**: Choose your role
   - **Broker Admin**: Full control over requests, documents, visibility, reminders
   - **Client/Seller**: Simplified view, respond to assigned requests

2. **Navigation**:
   - Admin: Dashboard → Requests → Data Room → Reminders
   - Client: Dashboard → My Requests → Shared Files

---

## Admin Demo Flows

All flows are fully clickable and demonstrate live updates across the UI.

### Flow A: Upload File → Auto-Update Progress

**Objective**: Show how file uploads trigger status changes and dashboard KPI updates

**Steps:**
1. Go to **Dashboard** → View progress (19/35 completed = 54%)
2. Navigate to **Requests** → Find "Finance" section
3. Click on **FIN-003** "Budget + Forecast"
4. Current status: "In Progress"
5. **Click the dashed upload zone** or "Choose Files" button
6. File uploads (simulated)
7. **Watch the status change** from "In Progress" → "Submitted"
8. **Activity Feed** logs: "Status: In Progress → Submitted"
9. Return to **Dashboard** → Notice:
   - "In Progress" count decreased by 1
   - "Submitted" count increased by 1
   - Overall progress bar updated

**Why It Matters**: Demonstrates real-time synchronization across all screens.

---

### Flow B: Duplicate Document Detection → Multi-Request Linking

**Objective**: Show duplicate detection and the ability to reuse documents across requests

**Steps:**
1. Go to **Data Room** → View document list
2. Observe that some documents are linked to multiple requests
3. Example: "EBITDA_Bridge_Q3_2024.xlsx" (DOC-004) is linked to FIN-005
4. Go to **Requests** → Open **FIN-001** "Trial Balance + FS Mapping"
5. Notice it already has 2 documents linked (DOC-001, DOC-002)
6. In a real scenario, if uploading a file that already exists:
   - **Warning banner**: "Similar file exists"
   - **3 Options**:
     - Attach existing document (reuse without re-upload)
     - Upload new version (replaces and re-links)
     - Continue as separate upload
7. Try clicking the upload area to see how this would work

**Why It Matters**: Prevents duplicate uploads, saves time, reduces confusion.

---

### Flow C: Create & Schedule Reminder Rule

**Objective**: Show how to set up automated follow-ups

**Steps:**
1. Go to **Reminders**
2. Click **"+ Create Reminder"**
3. Fill in:
   - Name: "Daily Overdue + Critical Tax"
   - Frequency: "Daily"
   - Filters: Check "Overdue Only" + "Critical Priority Only"
4. Click **"Create"**
5. New reminder appears in the list
6. **Activity Feed** logs: "Reminder created"
7. Notice "Next Send" shows tomorrow's date
8. Reminders targeting specific request types automatically identify relevant recipients

**Why It Matters**: Automates follow-ups so you don't have to manually email each party.

---

### Flow D: Toggle Document Visibility + Link to Request

**Objective**: Show two-level visibility (request-level & document-level)

**Steps:**
1. Go to **Data Room** → Click a document (e.g., "EBITDA_Bridge")
2. Notice the visibility badge: "Client Visible" or "Internal Only"
3. Go to **Requests** → Open request that uses this doc
4. In the sidebar, toggle **"Client Visibility"**: Yes/No
5. Return to **Data Room** → Notice the visibility status updated
6. Go to **Admin Dashboard** → KPI cards now show updated counts for "Client Visible Docs"
7. **Activity Feed** logs visibility change

**Why It Matters**: You can share specific requests while keeping other docs internal-only.

---

### Flow E: Admin Request Detail - Change Status

**Objective**: Show request lifecycle and status management

**Steps:**
1. Go to **Requests** → Click **"LEG-041"** "Litigation + Arbitration Log"
2. Current status: "Not Started" with **Blocked** flag
3. Click **"Change Status"** button
4. Valid next statuses are shown (depends on current status)
5. Since it's "Not Started", you can go to:
   - "In Progress"
   - "Blocked"
6. Click **"In Progress"**
7. Status updates immediately
8. **Activity Feed** shows: "Status: Not Started → In Progress (Admin status change)"
9. Notice all screens reflect the same status:
   - Request List table
   - Request Detail page
   - Activity Feed entry
   - Dashboard KPI counts

**Why It Matters**: Demonstrates status consistency across the entire platform (a key requirement).

---

## Client Demo Flows

### Flow D (from Client Perspective): Submit Narrative Response

**Objective**: Show how clients respond to requests

**Steps:**
1. **Login** as **Client/Seller**
2. Go to **My Requests**
3. Filter: "Open" (shows open requests)
4. Click on **"IT-303"** "Content Filtering" (type: "Both")
5. Read the instructions: "Upload file AND/OR provide written explanation"
6. Scroll to **"Written Response"** section
7. Type a response: "Using Fortinet FortiGate with web filtering enabled..."
8. Click **"Submit Response"**
9. **Success message**: "Response submitted successfully!"
10. Status changes: "Not Started" → "Submitted"
11. Go back to **Dashboard** → Notice:
    - "Open Requests" count down
    - "Recently Submitted" count up
12. Return to **My Requests** → Request now shows "Submitted" status

**Why It Matters**: Clients don't need email or Excel. They respond directly in the platform with clear guidance.

---

### Flow: Reuse Uploaded Document

**Objective**: Show clients can attach already-uploaded documents to new requests

**Steps:**
1. As Client, go to **My Requests**
2. Open a "Both" type request (needs upload + narrative)
3. Notice **"Already Uploaded Files"** section showing previously uploaded docs
4. Instead of re-uploading, click to **attach one of these files**
5. This saves time and prevents duplicate uploads

**Why It Matters**: Better UX for clients; reduces administrative burden.

---

## Key UI Elements to Explore

### Admin Dashboard
- **Circular Progress**: Overall diligence progress (19/35 = 54%)
- **Category Progress Bars**: Finance at 80%, M&A at 60%, etc.
- **KPI Cards**: Total, Completed, In Progress, Overdue, Blocked, Documents, etc.
- **Activity Feed**: Real-time log of all actions
- **Quick Actions**: Shortcuts to Requests, Data Room, Reminders

### Request List
- **Grouping by Category**: Click category headers to expand/collapse
- **Status Chips**: Color-coded (gray=Not Started, blue=In Progress, amber=Awaiting Review, green=Completed, red=Blocked/Overdue)
- **Priority Badges**: Red for Critical, gray for Important
- **Response Type**: Upload, Narrative, Qualitative, Both
- **Filters**: Category, Status, Priority, Client Visibility, Document attachment status
- **Quick Status Change**: Click status in the table to change (admin only)

### Request Detail (Admin)
- **Status Management**: Change status with validation
- **Response Sections**: Varies by response type
  - Upload: Drag-drop file upload
  - Narrative: Rich text input
  - Qualitative: Structured form (for future iterations)
  - Both: Both upload and text sections
- **Client Visibility Toggle**: Control if client can see this request
- **Linked Documents**: Shows all attachments with visibility badges
- **Activity Log**: Audit trail of all changes

### Request Detail (Client)
- **Clear Instructions**: Plain language explaining what's needed
- **Already Uploaded Files**: Suggests reusing existing documents
- **Response Form**: Tailored to request type
- **Submission Confirmation**: Shows success and status update

### Data Room
- **Folder Tree**: Organized by category/purpose
- **Document List**: With visibility badges and linked request counts
- **Upload Actions**: File + Folder uploads
- **Search & Filter**: By name, folder, visibility

### Activity Feed
- **Real-time Updates**: Shows all platform actions
- **User Attribution**: Who did what and when
- **Time Indicators**: "2h ago", "just now", etc.
- **Request Context**: Links to requests mentioned in activities

---

## Status Lifecycle (Important!)

```
Not Started
    ↓
In Progress (triggered by upload, narrative start, or qualitative response)
    ↓
Submitted (when client/admin completes submission)
    ↓
Awaiting Review (auto-transition or admin action)
    ↓
Completed (admin approves)

Exception States (can happen from any status):
- Blocked: Requires external condition to resolve
- Overdue: Past due date + not completed
```

**Key**: Status is consistent across ALL screens (Dashboard, List, Detail, Activity Feed, Filters).

---

## Data Model Highlights

### 35 Requests Total (5 per Category)
- **Finance** (5): Trial Balance, Revenue Recognition, Budget, Related Party Txns, EBITDA Bridge
- **M&A** (5): Governance, Value Creation, Deal Breakers, Sourcing, Timeline
- **Legal** (5): Debt Schedule, Letters of Credit, CA Meal/Rest, Penalties, Litigation
- **Insurance** (5): Purchase Agreement, Property Schedule, Workers Comp, Policies, Loss Runs
- **IT** (5): Email, Email Relay, Data Center, Server Refresh, Content Filtering
- **Tax** (5): Federal Returns, Form 2553, Shareholder Eligibility, Tax Basis, Employee Census
- **HR** (5): Turnover, Policies, Plan Defects, 401k Testing, Form 5500

### Response Types
- **Upload**: File attachment required
- **Narrative**: Written text response
- **Qualitative**: Structured form (Yes/No, dropdown, tags, note)
- **Both**: File + response required

### Visibility (Two Levels)
1. **Request-Level**: Admin toggles if client can see the request
2. **Document-Level**: Admin marks each doc as "Internal Only" or "Client Visible"
   - A request can be visible while its docs are internal
   - A doc can be shared while request remains internal

### Progress Calculation
- Progress = Completed Requests / Total Requests
- **NOT** based on file count
- Updates when:
  - File uploaded
  - Narrative submitted
  - Qualitative response completed
  - Admin marks request complete

---

## Realistic Demo Data

- **Deal**: Project Atlas - TargetCo, Inc. (Sell-Side)
- **Current Status**: 19/35 (54%) complete
- **Overdue Requests**: 3 (FIN-004, MA-022, LEG-041)
- **Blocked Requests**: 1 (LEG-041)
- **Mixed Statuses**: Not Started, In Progress, Submitted, Awaiting Review, Completed
- **Documents**: 35 uploaded with realistic names and types
- **Activity Feed**: 5+ recent activities showing realistic workflow
- **Reminders**: 2 active reminder rules (Daily Overdue, Weekly by Category)

---

## For Stakeholder Demo

**Key Messages to Highlight:**

1. **Replaces Spreadsheets**: All 35 requests visible in one searchable list, grouped by category
2. **Live Progress**: Dashboard shows real-time completion % and category breakdowns
3. **Request-Driven**: Every document links to a specific request, no orphaned files
4. **Two-Level Visibility**: You control both request access AND document access
5. **Duplicate Detection**: System warns if a file already exists, suggests reusing instead
6. **Automated Follow-ups**: Reminder rules send emails to specific parties on schedule
7. **Client Experience**: Simpler UI, plain-language instructions, reuse documents to reduce burden
8. **Status Clarity**: Linear workflow (Not Started → In Progress → Submitted → Awaiting Review → Completed)
9. **Activity Audit**: Every action logged with timestamp and actor

---

## Tips for Smooth Demo

1. **Start with Login** → Show role selection (Admin vs Client)
2. **Admin Path**: Dashboard → Request List → Detail → Data Room → Reminders
3. **Client Path**: Dashboard → My Requests → Shared Files
4. **Flow Demonstrations**:
   - Spend 2-3 min on Flow A (upload + status update) - shows live updates
   - 2 min on Flow D (client submission) - shows ease of use
   - 1-2 min each on other flows
5. **Highlight Status Consistency**: Open a request, show same status everywhere (list, detail, activity, dashboard KPI)
6. **Emphasize Real Data**: 35 specific requests, realistic documents, actual deal context
7. **Compare to Current State**: "Today you'd be emailing spreadsheets. Here, everything's in one live workspace."

---

## Technical Notes

- **Single Source of Truth**: All state managed through React Context
- **Status Validation**: Every status change validated through strict rules
- **Activity Feed**: Automatically created when any action occurs
- **Role-Based Visibility**: Client only sees requests marked `clientVisible=true` and docs marked `visibility='Client Visible'`
- **No Backend Required**: Full prototype with mock data, perfect for stakeholder testing

---

## Questions During Demo

**Q: Can I add new requests?**
A: Yes, "Create Request" and "Import from Template" are visible buttons. For this demo, we seeded 35 requests representing the full template across all categories.

**Q: What about comments or notes?**
A: The platform supports internal notes (admin-only) and client-facing instructions. Future iterations will add comment threads.

**Q: How do I export or report?**
A: "Export Tracker" button is available. Future version will support CSV export and custom reports.

**Q: Can clients upload to the data room directly?**
A: In this version, admins control data room structure. Clients can upload files when responding to requests.

**Q: How does it handle large files?**
A: Our production version uses chunked uploads and integrates with Vercel Blob for scalable file storage.

---

## Next Steps (Not in This Prototype)

- Comment threads between admin and client
- Custom qualitative form builder (choose Yes/No, dropdowns, etc. per request)
- Real file upload with antivirus scanning
- Email integration for notifications
- Multi-deal workspace
- Team management and roles (reviewer, coordinator, etc.)
- Advanced reporting and analytics
- Integration with popular tools (Slack, Microsoft Teams, etc.)
