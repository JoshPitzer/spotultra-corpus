---
plane: Fabric
spotultra_id: "566"
operation_id: Workspaces_RemoveAdminTemporaryAccess
capability: user-access/temporary-access/remove
method: POST
path: /v1/admin/workspaces/{workspaceId}/removeAdminTemporaryAccess
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 566 — Workspaces_RemoveAdminTemporaryAccess

## 1. Closing out an investigation into a personal workspace

A tenant administrator finished diagnosing a reported issue in a user's "My Workspace" and no longer needs access. Removing the temporary access ends the admin's visibility into that workspace immediately rather than waiting for the 24-hour window to lapse.

## 2. Ending access after a compliance review

A compliance review of a specific employee's personal workspace has concluded, and the admin wants to promptly revoke the temporary access that was granted for the review. Calling this operation removes that access right away.

## 3. Releasing access after an automated audit scan

A governance tool running as a service principal with tenant admin rights obtained temporary access to a user's personal workspace to run a scan, and now that the scan is complete it needs to explicitly release that access. Calling this operation removes the grant.
