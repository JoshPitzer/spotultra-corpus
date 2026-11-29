---
plane: PowerBI
spotultra_id: "200"
operation_id: Reports_DeleteReportInGroup
capability: reports/reports/delete
method: DELETE
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 200 — Reports_DeleteReportInGroup

## 1. Removing a decommissioned report from a team workspace

A workspace admin needs to remove a report that's no longer relevant from a shared team workspace. Calling this operation with the group ID and report ID deletes it from that workspace.

## 2. Automated cleanup via a service principal

An automated governance process, authenticated as a service principal profile, needs to delete a flagged report from a specific group as part of a scheduled cleanup job. This operation supports being called by a service principal profile for exactly that purpose.

## 3. Removing a duplicate report after consolidation

Two reports in the same workspace were found to be duplicates, and the redundant one needs to be removed, leaving the primary report intact. This operation deletes just the specified duplicate report by its ID within that group.
