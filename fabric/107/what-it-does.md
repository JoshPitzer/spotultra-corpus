---
plane: Fabric
spotultra_id: "107"
operation_id: Workspaces_CreateWorkspace
capability: workspaces-folders/workspaces/create
method: POST
path: /v1/workspaces
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 107 — Workspaces_CreateWorkspace

## Operation

POST `/v1/workspaces` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new Fabric workspace. A workspace is the container Fabric items — such as lakehouses, notebooks, and reports — are organized and managed inside. The caller supplies a display name and, optionally, a description, and the new workspace is provisioned as a standalone container ready to hold items.

The caller can optionally assign the new workspace to a specific Fabric capacity at creation time by supplying a capacity ID, and can optionally place the workspace inside a domain by supplying a domain ID. If neither is supplied, the workspace is created without a capacity or domain assignment.

The workspace name must be unique among unused workspace names and cannot exceed 256 characters; the reserved name "Admin monitoring" cannot be used. The description, if supplied, cannot exceed 4000 characters.

## What it returns or changes

On success, tenant state changes by the addition of one new workspace. The response returns the created `Workspace` object, including its generated `id`, `displayName`, `description`, `type` (ordinarily "Workspace"), the assigned `capacityId` and `domainId` if any, the `capacityRegion` the assigned capacity resides in, applied `tags`, and an `apiEndpoint` URL when workspace-specific endpoints are enabled. The response also carries a `Location` header pointing at the newly created workspace's URL.

Supplying `capacityId` at creation time changes which capacity the workspace draws compute resources from; supplying `domainId` changes which domain the workspace is grouped under.

## Who can call it and at what scope

This operation is caller-scoped in its effect — it creates one workspace, visible and usable according to the permissions the caller and any collaborators are subsequently granted on it — but calling it at all requires tenant-level permission. The caller must have permission to create workspaces, granted by a Fabric administrator, and must have contributor permissions on (or be an admin of) any capacity assigned at creation time. Service principals additionally require permission to create workspaces granted by a Fabric administrator. The required delegated scope is Workspace.ReadWrite.All. Supported identities are users, service principals, and managed identities.

## Limitations

The service enforces a rate limit; when exceeded, the response is `429 Too Many Requests` with a `Retry-After` header indicating how long to wait before retrying. Workspace names must be unique among unused names, capped at 256 characters; descriptions are capped at 4000 characters; "Admin monitoring" is a reserved name that cannot be assigned.
