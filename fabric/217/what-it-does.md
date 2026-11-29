---
plane: Fabric
spotultra_id: "217"
operation_id: Items_GetDataflow
capability: dataflows/dataflows/get
method: GET
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 217 — Items_GetDataflow

## Operation

GET `/v1/workspaces/{workspaceId}/dataflows/{dataflowId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the properties of one specific Dataflow item in a Fabric workspace. The caller identifies the target precisely by naming both the workspace (`workspaceId`) and the dataflow (`dataflowId`) in the path.

Unlike listing dataflows in a workspace, this operation is scoped to exactly one item and returns its structured properties directly, rather than an array covering every dataflow in the workspace.

## What it returns or changes

The response is a `Dataflow` object, which can include `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, and `sensitivityLabel`. This is a read-only operation and changes no tenant state.

## Who can call it and at what scope

The response is scoped to the single Dataflow item named by `workspaceId` and `dataflowId` in the path. The caller must have *read* permissions for the dataflow. Required delegated scopes are Dataflow.Read.All, Dataflow.ReadWrite.All, Item.Read.All, or Item.ReadWrite.All. Both user and service principal/managed identity callers are supported.

## Limitations

The service enforces a rate limit; a `429 Too Many Requests` response includes a `Retry-After` header. The call returns `ItemNotFound` if the requested item does not exist.
