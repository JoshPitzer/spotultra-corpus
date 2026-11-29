---
plane: PowerBI
spotultra_id: "274"
operation_id: Reports_DeleteReport
capability: reports/reports/delete
method: DELETE
path: /v1.0/myorg/reports/{reportId}
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 274 — Reports_DeleteReport

## 1. Deleting a personal draft report

A user created a draft report directly in their My Workspace for experimentation and no longer needs it. Calling this operation with the report's ID removes it from their personal workspace.

## 2. Cleaning up a personal workspace before an audit

A user preparing for an access review wants to remove reports they no longer use from their own My Workspace, keeping only what's relevant. This operation deletes each unwanted report by ID.

## 3. Removing a mistakenly created personal report

A user accidentally published a report to their own My Workspace instead of a shared workspace and wants it gone entirely from that personal location. Calling this operation with the report's ID deletes it.
