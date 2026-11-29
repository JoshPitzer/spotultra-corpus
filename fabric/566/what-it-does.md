---
plane: Fabric
spotultra_id: "566"
operation_id: Workspaces_RemoveAdminTemporaryAccess
capability: user-access/temporary-access/remove
method: POST
path: /v1/admin/workspaces/{workspaceId}/removeAdminTemporaryAccess
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 566 — Workspaces_RemoveAdminTemporaryAccess

## Operation

POST `/v1/admin/workspaces/{workspaceId}/removeAdminTemporaryAccess` — Fabric plane, `api.fabric.microsoft.com`. This is a tenant-admin operation: its path starts with `/v1/admin/`.

## What it does

This operation removes a Fabric administrator's previously granted temporary access to a specific user's personal "My Workspace." The workspace to remove access from is identified by its id in the path, and the target must in fact be a "My Workspace" — the spec's error definitions state that the call fails with EntityNotFound if the workspace id doesn't exist or the workspace is not a "My Workspace."

If the caller does not currently have temporary access to the designated personal workspace, the call fails with a BadRequest error rather than succeeding as a no-op. This lets a tenant admin explicitly end an active grant of temporary access before its 24-hour window would otherwise expire, or clean up after an investigation is complete.

## What it returns or changes

This is a write operation with an empty response body on success (200 OK). Its effect is to revoke the calling admin's active temporary access grant on the specified user's "My Workspace." No optional parameters are available beyond the workspace id in the path.

## Who can call it and at what scope

This is a tenant-admin operation, not scoped to the caller's own content: it acts on a designated user's personal "My Workspace," and only a Fabric administrator (or a service principal with the tenant admin role) is authorized to call it. The required delegated scope is Tenant.ReadWrite.All. Both interactive users and service principals/managed identities are supported identities for this call, per Microsoft's documented identity support table.

## Limitations

Maximum 25 requests per minute; exceeding this returns 429 Too Many Requests with a `Retry-After` header. The target workspace must exist and must be a "My Workspace," or the call fails with EntityNotFound. If the caller does not currently have access to the designated personal workspace, the call fails with BadRequest. Only tenant admins and service principals with the tenant admin role are authorized to call the API; anyone else receives Unauthorized.
