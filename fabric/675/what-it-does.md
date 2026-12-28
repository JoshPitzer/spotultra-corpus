---
plane: Fabric
spotultra_id: "675"
operation_id: Items_DeletePaginatedReport
capability: reports/paginated-reports/delete-paginated-report
method: DELETE
path: /v1/workspaces/{workspaceId}/paginatedReports/{paginatedReportId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
note: Permanent: a deleted paginated report cannot be restored. Tell the person before sending, and save its definition first (fabric/678) if it may be needed again.
---
# Fabric 675 — Items_DeletePaginatedReport

## Operation

DELETE `/v1/workspaces/{workspaceId}/paginatedReports/{paginatedReportId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation permanently deletes a single paginated report, identified by its ID, from the
specified workspace. It is a destructive, irreversible action: once deleted, the paginated
report and its definition are gone.

## What it returns or changes

The response carries no body on success; the paginated report is removed from the workspace.

## Who can call it and at what scope

The request is scoped to one workspace and one paginated report within it. Both user identities
and service principal or managed identities are supported.

## Limitations

The caller must have contributor-level or higher permission on the paginated report. The service
enforces a rate limit; when exceeded, it returns HTTP 429 with a `Retry-After` header.
