---
plane: Fabric
spotultra_id: "153"
operation_id: Workspaces_AssignToCapacity
capability: workspaces-folders/capacity-assignment/assign
method: POST
path: /v1/workspaces/{workspaceId}/assignToCapacity
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 153 — Workspaces_AssignToCapacity

## Spec source

`tools/sources/authoring/workspaces-folders/actions/capacity-assignment.json` — the operation located by `"x-spotultra-spotultra-id": "153"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/workspaces-folders/actions/capacity-assignment.json` (spec record)

Assigns the specified workspace to the specified capacity. (`paths["/v1/workspaces/{workspaceId}/assignToCapacity"]["post"].summary`)
Required Scope: Capacity.ReadWrite.All and Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/assignToCapacity"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/workspaces/assign-to-capacity

Permissions: the caller must have contributor permissions or be a capacity Admin; the caller must have admin workspace role.
Limitations: Fabric items (non-PowerBI) don't support migration across region. Workspaces with Fabric items (non-PowerBI) can only be assigned to Fabric, Fabric trial, or Power BI Premium capacity.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
URI: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/assignToCapacity`.
URI parameter: `workspaceId` (path, required, uuid) — the workspace ID.
Request body: one required uuid, `capacityId`, naming the capacity that is to receive the workspace.
Response: `202` means the service took the request and the assignment is still running. A throttled call gets `429` with a `Retry-After` header. Any other status carries the shared `ErrorResponse` shape, for example with `UnknownError`.
Sample request: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/assignToCapacity` with a body holding only the required `capacityId` (string uuid); the sample response is a bare 202 status code with no body.

## Notes

The 202 Accepted response means the write is asynchronous: the assignment is "in progress" after the call returns, not completed synchronously.
