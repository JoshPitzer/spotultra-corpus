---
plane: Fabric
spotultra_id: "154"
operation_id: Workspaces_AssignToDomain
capability: workspaces-folders/domain-assignment/assign
method: POST
path: /v1/workspaces/{workspaceId}/assignToDomain
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 154 — Workspaces_AssignToDomain

## Operation

POST `/v1/workspaces/{workspaceId}/assignToDomain` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation assigns a specific, already-identified workspace to a specific domain. The caller supplies the workspace ID in the path and the target domain's ID in the request body. A domain in Fabric is a grouping construct that a tenant uses to organize workspaces along business-unit or subject-area lines, and this operation is how one workspace's membership in such a grouping is established or changed.

The call is a single, direct assignment: one workspace, one domain, one request. It does not search for or select a workspace, and it does not create the domain — the domain must already exist and be identified by its ID before this operation can be called against it.

## What it returns or changes

On success, the operation returns 200 OK with no response body, and the tenant-state change is that the specified workspace becomes a member of the specified domain, replacing any prior domain assignment the workspace had. The request body carries exactly one field, `domainId`, which is required and determines which domain the workspace is moved into.

## Who can call it and at what scope

This operation is scoped to a single workspace identified by its ID in the path; it does not act tenant-wide and does not enumerate or affect other workspaces. Per the spec, the caller must have contributor permissions on the workspace or be a domain Admin, and the caller must also have the workspace admin role. The required delegated scope is Workspace.ReadWrite.All. Both user identities and service principal / managed identities are supported.

## Limitations

The service enforces a rate limit; when exceeded, the response is 429 with a `Retry-After` header stating how long to wait before retrying. No pagination or preview/beta flag is stated for this operation. Common error conditions documented include the domain not being found, the workspace not being found, insufficient permissions to the domain, and insufficient workspace role.
