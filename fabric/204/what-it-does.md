---
plane: Fabric
spotultra_id: "204"
operation_id: Items_GetDataPipelineDefinition
capability: data-factory/data-pipeline/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 204 — Items_GetDataPipelineDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/getDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves the full public definition of one specific, already-identified data pipeline — the underlying content that describes its activities, not just its display name and description. Even though it reads content rather than listing summary metadata, it is invoked as a POST because retrieving a full definition can be a longer-running operation.

The sensitivity label applied to the pipeline is explicitly not part of what this call returns; it returns the pipeline's structural definition only.

## What it returns or changes

The response is a `DataPipelineDefinitionResponse` containing a `definition` object made up of one or more `parts`. Each part has a `path` (such as `pipeline-content.json` or `.platform`), a base64-encoded `payload`, and a `payloadType` (for example `InlineBase64`). A 200 response returns the definition directly; a 202 response indicates retrieval is still in progress, with `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking completion.

The notable optional parameter is `format`, which controls the format of the returned data pipeline public definition.

## Who can call it and at what scope

Results are scoped to the single data pipeline identified in the request, within its workspace — not tenant-wide. The caller must have *read and write* permissions for that data pipeline, and the request must carry the delegated scope DataPipeline.ReadWrite.All or Item.ReadWrite.All. Both user identities and service principal / managed identities are supported.

## Limitations

The service enforces a rate limit; when exceeded, it returns a 429 response with a `Retry-After` header. Requesting the definition of an item type or pipeline that doesn't support this operation returns an `OperationNotSupportedForItem` error. The sensitivity label is never included in the returned definition.
