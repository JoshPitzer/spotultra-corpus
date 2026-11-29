---
plane: Fabric
spotultra_id: "571"
operation_id: Items_UpdateReport
capability: reports/reports/update
method: PATCH
path: /v1/workspaces/{workspaceId}/reports/{reportId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 571 — Items_UpdateReport

## 1. Renaming a report after a reorganization

A team renames its reporting conventions and needs an existing report's display name updated to match the new standard. Calling this operation with a new `displayName` renames it in place.

## 2. Updating a report's description for clarity

A report's original description no longer reflects what it covers, and a workspace contributor wants to clarify it for other users browsing the workspace. Supplying a new `description` updates just that field.

## 3. Correcting a typo in a report's name

A report was published with a misspelled display name, and a contributor wants to fix it without republishing the report's content. This operation updates the `displayName` while leaving the report's definition untouched.
