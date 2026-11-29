---
plane: Fabric
spotultra_id: "636"
operation_id: Workspaces_UnassignFromDomain
capability: workspaces-folders/domain-assignment/unassign
method: POST
path: /v1/workspaces/{workspaceId}/unassignFromDomain
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 636 — Workspaces_UnassignFromDomain

## Operation

POST `/v1/workspaces/{workspaceId}/unassignFromDomain` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation removes a specific, already-identified workspace's assignment to whatever domain it currently belongs to. The caller supplies only the workspace ID in the path; there is no request body, since the operation clears the existing domain relationship rather than pointing it at a new one.

After the call, the workspace no longer belongs to any domain. It does not delete the workspace, does not delete the domain, and does not affect any other workspace's domain membership — only the named workspace's own domain link is cleared.

## What it returns or changes

On success, the operation returns 200 OK with no response body. The tenant-state change is that the specified workspace's domain assignment is cleared, so the workspace is left with no domain until it is assigned to one again.

## Who can call it and at what scope

This operation is scoped to a single workspace identified by its ID in the path; it does not act tenant-wide and does not affect other workspaces. Per the spec, the caller must have the workspace admin role. The required delegated scope is Workspace.ReadWrite.All. Both user identities and service principal / managed identities are supported.

## Limitations

The service enforces a rate limit; when exceeded, the response is 429 with a `Retry-After` header stating how long to wait before retrying. No pagination or preview/beta flag is stated for this operation. Common error conditions documented include the workspace not being found and insufficient workspace role.
