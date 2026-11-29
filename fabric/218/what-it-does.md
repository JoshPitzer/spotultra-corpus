---
plane: Fabric
spotultra_id: "218"
operation_id: Items_UpdateDataflow
capability: dataflows/dataflows/update
method: PATCH
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 218 — Items_UpdateDataflow

## Operation

PATCH `/v1/workspaces/{workspaceId}/dataflows/{dataflowId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the properties of one specific Dataflow item in a Fabric workspace. The caller identifies the target precisely by naming both the workspace (`workspaceId`) and the dataflow (`dataflowId`) in the path, then supplies the fields to change in the request body.

The fields that can be changed are the item's `displayName` and its `description`. Only the fields supplied in the request are changed; the dataflow's underlying query logic and definition are not affected by this operation.

## What it returns or changes

This is a write operation: it changes the named Dataflow item's `displayName` and/or `description` in place. A successful call returns `200 OK` with the updated `Dataflow` object reflecting the new values.

## Who can call it and at what scope

The effect is scoped to the single Dataflow item named by `workspaceId` and `dataflowId` in the path — it does not affect other items in the workspace. The caller must have *read and write* permissions for the dataflow. Required delegated scopes are Dataflow.ReadWrite.All or Item.ReadWrite.All. Both user and service principal/managed identity callers are supported.

## Limitations

The service enforces a rate limit; a `429 Too Many Requests` response includes a `Retry-After` header. The call returns `ItemNotFound` if the requested item does not exist, or `InvalidRequest` if the update request is invalid.
