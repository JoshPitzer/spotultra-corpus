---
plane: Fabric
spotultra_id: "200"
operation_id: Items_CreateDataPipeline
capability: data-factory/data-pipeline/create
method: POST
path: /v1/workspaces/{workspaceId}/dataPipelines
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 200 — Items_CreateDataPipeline

## Operation

POST `/v1/workspaces/{workspaceId}/dataPipelines` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new data pipeline item inside a specified workspace. It is a write operation: the caller supplies at minimum a display name, and Fabric provisions a new data pipeline item in the target workspace.

The caller can optionally supply the pipeline's public definition content at creation time, so the new pipeline starts with actual activities defined rather than being empty. Because provisioning can take time, this API supports long-running operations: the immediate response may indicate the pipeline is still being provisioned, with a status to poll until it completes.

## What it returns or changes

On success, tenant state changes: a new data pipeline item now exists in the target workspace. A 201 response returns the created `DataPipeline` object, including its assigned `id`, `displayName`, `description`, `type`, `workspaceId`, and `sensitivityLabel`. A 202 response indicates the pipeline is still being provisioned, with `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking completion.

Notable optional parameters in the request body: `description` (up to 256 characters), `folderId` (places the new pipeline in a specific folder instead of the workspace root), `definition` (the pipeline's public definition content, supplied as base64-encoded parts), and `sensitivityLabelSettings` (applies a sensitivity label to the new item).

## Who can call it and at what scope

The effect is scoped to the single workspace named in the request — a new item is created in that workspace only, not tenant-wide. The caller must hold at least the *contributor* workspace role on that workspace, and the request must carry the delegated scope DataPipeline.ReadWrite.All or Item.ReadWrite.All. Both user identities and service principal / managed identities are supported.

## Limitations

The workspace must be on a supported Fabric capacity for the creation to succeed. The service enforces a rate limit; when exceeded, it returns a 429 response with a `Retry-After` header. Common failure conditions include an invalid item type, a display name already in use within the workspace, a corrupted definition payload, or the workspace's item limit being exceeded. After a refused create the name can stay taken for a short time: a new create then gets `409` `ItemDisplayNameNotAvailableYet`. Wait and send it again.
