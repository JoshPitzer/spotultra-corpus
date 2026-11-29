---
plane: Fabric
spotultra_id: "113"
operation_id: Workspaces_GetWorkspace
capability: workspaces-folders/workspaces/get
method: GET
path: /v1/workspaces/{workspaceId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 113 — Workspaces_GetWorkspace

## Operation

GET `/v1/workspaces/{workspaceId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the current information for one Fabric workspace, identified by its workspace ID. It is a single-item lookup: given a workspace ID, it returns that workspace's details as they stand right now — it does not list workspaces, search for one by name, or return anything about the items inside the workspace.

The response describes the workspace itself: its identity, display name, description, workspace type (a personal "My workspace," a standard workspace, or an admin monitoring workspace), and the capacity and domain it is assigned to. It also reports the workspace's dedicated Microsoft Entra identity (its application ID and service principal ID) when the workspace has one, and the OneLake endpoints used to reach data stored in the workspace.

An optional `preferWorkspaceSpecificEndpoints` query parameter changes whether the OneLake and API endpoints returned are the workspace-specific ones (useful for access over private links) or the general public region-based endpoints.

## What it returns or changes

On success, it returns a `WorkspaceInfo` object with fields including: `id`, `displayName`, `description`, `type` (Personal, Workspace, or AdminWorkspace), `capacityId`, `capacityRegion`, `capacityAssignmentProgress` (Completed, Failed, or InProgress), `domainId`, `workspaceIdentity` (applicationId, servicePrincipalId), `oneLakeEndpoints` (blobEndpoint, dfsEndpoint), `apiEndpoint` (present only when workspace-specific endpoints are requested), and `tags` (applied tags with id and displayName). This is a read: nothing about the workspace changes as a result of calling it.

Setting `preferWorkspaceSpecificEndpoints` to true switches the endpoints in the response to workspace-specific ones that support private-link access; leaving it false or omitted returns the general, region-based public endpoints.

## Who can call it and at what scope

Results are scoped to the single workspace identified in the request — this operation does not expose tenant-wide data. The caller must hold the *viewer* role or higher on that specific workspace. It requires the `Workspace.Read.All` or `Workspace.ReadWrite.All` delegated scope. Supported identities are users, service principals, and managed identities.

## Limitations

The service enforces a rate limit; when exceeded, it returns HTTP 429 with a `Retry-After` header stating how many seconds to wait before retrying. No pagination applies, since the operation returns a single workspace. No preview/beta flag or plan restriction is stated in the spec or documentation.
