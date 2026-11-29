---
plane: Fabric
spotultra_id: "215"
operation_id: Items_CreateDataflow
capability: dataflows/dataflows/create
method: POST
path: /v1/workspaces/{workspaceId}/dataflows
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 215 — Items_CreateDataflow

## Operation

POST `/v1/workspaces/{workspaceId}/dataflows` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new Dataflow item in a specified Fabric workspace. The caller names the workspace by `workspaceId` in the path and supplies at minimum a `displayName` for the new dataflow in the request body.

Optionally, the caller can supply a public `definition` — the dataflow's queries and transformation logic, structured as a set of base64-encoded definition parts — so the dataflow is created already populated with its logic rather than empty. The caller can also set a `description`, place the new dataflow in a specific `folderId` (defaulting to the workspace root if omitted), and apply `sensitivityLabelSettings`. Creation is a long-running operation: the workspace's Fabric capacity provisions the new item, which can complete immediately or take longer depending on capacity load.

## What it returns or changes

This is a write operation: it adds a new Dataflow item to tenant state in the named workspace. On immediate completion it returns `201 Created` with the new `Dataflow` object, including its assigned `id`, `displayName`, `description`, `type`, `workspaceId`, and (if set) `sensitivityLabel`. If provisioning is still in progress, it returns `202 Accepted` with `Location` and `x-ms-operation-id` headers that let the caller track the long-running operation to completion, plus a `Retry-After` header.

## Who can call it and at what scope

The new item is created within the single workspace named by `workspaceId` in the path. The caller must have a *contributor* workspace role. Required delegated scopes are Dataflow.ReadWrite.All or Item.ReadWrite.All. Both user and service principal/managed identity callers are supported.

## Limitations

The workspace must be on a supported Fabric capacity for Dataflow creation to succeed. The service enforces a rate limit; a `429 Too Many Requests` response includes a `Retry-After` header. Creation can fail with `InvalidItemType`, `ItemDisplayNameAlreadyInUse` if the name is already used in the workspace, or `CorruptedPayload` if the provided definition payload is malformed.
