---
plane: Fabric
spotultra_id: "195"
operation_id: Items_GetDataBuildToolJobDefinition
capability: data-factory/data-build-tool-job/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 195 — Items_GetDataBuildToolJobDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/getDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the full public definition of a specific DataBuildToolJob item — the actual dbt content (files) that make up the job, not just its display name and description. The caller identifies the item by its workspace ID and item ID; an optional `format` query parameter selects the definition format to retrieve.

The definition comes back as a set of parts, each with a path and a base64-encoded payload — this is the CI/CD-oriented representation of the dbt job's content, intended for source-control and deployment scenarios. Per Microsoft's documentation, the item's sensitivity label is not included as part of the definition.

Because retrieving a full definition can take time, this operation supports long-running operations: it can return the definition immediately or accept the request for asynchronous processing that the caller polls to completion.

## What it returns or changes

Although this is a POST call, it is a read of the item's definition content — it does not modify the DataBuildToolJob. On immediate success (200) it returns a `DataBuildToolJobDefinitionResponse` containing a `definition` object with a `parts` array; each part has a `path`, a base64 `payload`, and a `payloadType`. On 202, retrieval continues asynchronously, and the response carries `Location`, `x-ms-operation-id`, and `Retry-After` for polling. The optional `format` parameter changes which definition format is returned.

## Who can call it and at what scope

The result is scoped to the single named DataBuildToolJob item — it returns only that item's definition, not other items' or tenant-wide data. The caller must have *read and write* permissions for that specific DataBuildToolJob. The required delegated scope is Item.ReadWrite.All. Supported identities are Microsoft Entra users, service principals, and managed identities.

## Limitations

DataBuildToolJob is currently in Preview. The endpoint is subject to the service's rate limit, returning a 429 with a `Retry-After` header when exceeded. The call fails with OperationNotSupportedForItem if the operation isn't supported for the requested item. The returned definition never includes the item's sensitivity label.
