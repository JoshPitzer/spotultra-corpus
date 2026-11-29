---
plane: Fabric
spotultra_id: "318"
operation_id: Workspaces_GrantAdminTemporaryAccess
capability: user-access/temporary-access/grant
method: POST
path: /v1/admin/workspaces/{workspaceId}/grantAdminTemporaryAccess
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 318 — Workspaces_GrantAdminTemporaryAccess

## Operation

POST `/v1/admin/workspaces/{workspaceId}/grantAdminTemporaryAccess` — Fabric plane, `api.fabric.microsoft.com`. This is a tenant-admin operation: its path starts with `/v1/admin/`.

## What it does

This operation grants a Fabric administrator temporary, time-limited (24-hour) access to inspect a specific user's personal "My Workspace." The workspace to grant access to is identified by its id in the path, and the target workspace must in fact be a "My Workspace" (a personal workspace), not a shared team workspace — the spec's error definitions state that the call fails with EntityNotFound if the workspace id doesn't exist or the workspace is not a "My Workspace."

This is distinct from ordinary workspace role assignment: it does not add a role assignment record to a shared workspace, and it is not scoped to a single caller's own content. It exists specifically so a tenant administrator can look into a particular user's personal workspace — for example during an investigation or support case — without that access being permanent.

If access to the target personal workspace has already been granted, the call fails with a BadRequest error rather than extending or renewing the existing grant.

## What it returns or changes

This is a write operation with an empty response body on success (200 OK). Its effect is to create a temporary (24-hour) administrative access grant on the specified user's "My Workspace," which is not a parameter-tunable duration — the 24-hour window is fixed by the operation itself. No optional parameters are available beyond the workspace id in the path.

## Who can call it and at what scope

This is a tenant-admin operation, not scoped to the caller's own content: it acts on a designated user's personal "My Workspace," and only a Fabric administrator (or a service principal with the tenant admin role) is authorized to call it. The required delegated scope is Tenant.ReadWrite.All. Both interactive users and service principals/managed identities are supported identities for this call, per Microsoft's documented identity support table.

## Limitations

Maximum 25 requests per minute; exceeding this returns 429 Too Many Requests with a `Retry-After` header. The target workspace must exist and must be a "My Workspace," or the call fails with EntityNotFound. If access has already been granted, the call fails with BadRequest rather than succeeding again. Only tenant admins and service principals with the tenant admin role are authorized to call the API; anyone else receives Unauthorized.
