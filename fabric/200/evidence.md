---
plane: Fabric
spotultra_id: "200"
operation_id: Items_CreateDataPipeline
capability: data-factory/data-pipeline/create
method: POST
path: /v1/workspaces/{workspaceId}/dataPipelines
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 200 — Items_CreateDataPipeline

## Spec source

`tools/sources/authoring/data-factory/actions/data-pipeline.json` — the operation located by `"x-spotultra-spotultra-id": "200"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/data-factory/actions/data-pipeline.json` (spec record)

Permissions: the caller must have a *contributor* workspace role. (`paths["/v1/workspaces/{workspaceId}/dataPipelines"]["post"].description`)
Required Delegated Scopes: DataPipeline.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/dataPipelines"]["post"].description`)
Limitations: to create a data pipeline, the workspace must be on a supported Fabric capacity. (`paths["/v1/workspaces/{workspaceId}/dataPipelines"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/datapipeline/items/create-data-pipeline

Creates a data pipeline in the specified workspace. This API supports long running operations (LRO).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Request body (`CreateDataPipelineRequest`): `displayName` (required), `description` (optional, maximum length 256 characters), `folderId` (optional — if not specified or null, the pipeline is created with the workspace as its folder), `definition` (optional public definition), `sensitivityLabelSettings` (optional).
Responses: 201 Created returns the created `DataPipeline` object (`id`, `displayName`, `description`, `type`, `workspaceId`, `sensitivityLabel`, etc.); 202 Accepted means provisioning is in progress and returns `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking the long-running operation.
429 Too Many Requests returns an `ErrorResponse` with a `Retry-After` header.
Other status codes: common error codes `InvalidItemType` (item type is invalid), `ItemDisplayNameAlreadyInUse` (item display name is already used), `CorruptedPayload` (the provided payload is corrupted), `WorkspaceItemsLimitExceeded` (workspace item limit exceeded).

## Request contract — every definition part carries all three members

Microsoft refuses a `definition.parts` element that lacks `payloadType`: `400`, `InvalidInput` /
`InvalidParameter` — "Required property 'payloadType' not found in JSON.", naming the path of the
incomplete part. Microsoft's spec declares `path`, `payload` and `payloadType` all optional on the part
object. This operation and its sibling fabric/213 share that part object.

`path`, `payload` and `payloadType` are therefore required on every `body:definition.parts` item,
so an incomplete part is refused locally before dispatch. Microsoft's own definition-part examples
on
https://learn.microsoft.com/en-us/rest/api/fabric/datapipeline/items/update-data-pipeline-definition
(retrieved 2026-08-26) supply all three on every part.

The array and the `definition` wrapper are as captured. `definition` itself is **not** required on
this create. The requirement is declared on the part object itself, as for every item type
([contract format](../../docs/formats/operation-contract.md#request-member)).

## Upstream change

The spec copy was brought to `dataPipeline/swagger.json` paths["/workspaces/{workspaceId}/dataPipelines"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[201].members[+logicalId]`

## Service behaviour

On 2026-12-25 (UTC), in a development tenant, this operation was sent with `definition.format` `JSON`. It was refused with 400 `InvalidDefinitionFormat`, and no item was left. With `definition.format` left out, creates succeeded.

On 2026-12-28 (UTC), in a development tenant, two creates that followed a refused one at once, under the same name, got 409 `ItemDisplayNameNotAvailableYet`. One of them succeeded about two minutes later.
