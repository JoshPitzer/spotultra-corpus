---
plane: Fabric
spotultra_id: "279"
operation_id: Items_CreateEventhouse
capability: eventhouse/eventhouse/create
method: POST
path: /v1/workspaces/{workspaceId}/eventhouses
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 279 — Items_CreateEventhouse

## Operation

POST `/v1/workspaces/{workspaceId}/eventhouses` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new eventhouse item in a specified Fabric workspace. An eventhouse is a Fabric item that hosts one or more KQL databases for real-time data ingestion and querying, and creating one provisions a new instance ready to hold that data. The caller supplies a display name and, optionally, a description, a target folder, a consumption-level creation payload, a full item definition, and sensitivity label settings.

Because provisioning an eventhouse can take time, this is a long-running operation: the API may respond immediately with the created item, or it may respond that provisioning has been accepted and is still in progress, giving the caller a way to track completion. The eventhouse can be created either with a simple creation payload (for example, setting its minimum consumption level) or with a full definition made of parts — but not both in the same request. Without a definition, Fabric also creates a KQL database of the same name in the eventhouse; with an `EventhouseProperties.json` part it creates none.

## What it returns or changes

On success, this call adds a new eventhouse item to the target workspace, consuming one of the workspace's item slots. A 201 response returns the new `Eventhouse` object, including its assigned item ID, display name, description, workspace ID, and any sensitivity label. A 202 response means provisioning is still underway; the response carries a `Location` header and an `x-ms-operation-id` for polling the operation's status, plus a `Retry-After` header. The `folderId` parameter places the new eventhouse in a specific folder instead of the workspace root. The `creationPayload.minimumConsumptionUnits` field sets the eventhouse's minimum consumption level; the `definition` field supplies a full item definition instead.

## Who can call it and at what scope

The effect is scoped to the single workspace named in the request — a new item is created in that workspace only, not tenant-wide. The caller must hold at least the *contributor* role on the workspace, and the request must carry the Eventhouse.ReadWrite.All or Item.ReadWrite.All delegated scope. Both user identities and service principals or managed identities are supported.

## Limitations

The target workspace must be on a supported Fabric capacity for the eventhouse to be created. The endpoint is subject to the service's rate limiting: exceeding it returns a 429 response with a `Retry-After` header. Creation can fail if the item type is invalid, if the display name is already used by another item, if the supplied payload is corrupted, or if the workspace's item limit has been exceeded.
