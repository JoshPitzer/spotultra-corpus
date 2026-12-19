---
plane: Fabric
spotultra_id: "203"
operation_id: Items_UpdateDataPipeline
capability: data-factory/data-pipeline/update
method: PATCH
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 203 — Items_UpdateDataPipeline

## Spec source

`tools/sources/authoring/data-factory/actions/data-pipeline.json` — the operation located by `"x-spotultra-spotultra-id": "203"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/data-factory/actions/data-pipeline.json` (spec record)

Updates the properties of the specified data pipeline. (`paths["/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}"]["patch"].summary`)
Permissions: the caller must have *read and write* permissions for the data pipeline. (`paths["/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}"]["patch"].description`)
Required Delegated Scopes: DataPipeline.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/datapipeline/items/update-data-pipeline

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Path parameters: `workspaceId`, `dataPipelineId` (both required).
Request body (`UpdateDataPipelineRequest`): `displayName` (optional — must follow naming rules according to item type), `description` (optional, maximum length 256 characters).
Response 200 returns the updated `DataPipeline` object.
429 Too Many Requests returns an `ErrorResponse` with a `Retry-After` header.
Other status codes: common error codes `ItemNotFound` (the requested item was not found) and `InvalidRequest` (invalid update request).

## Service behaviour

The upstream spec marks every request member optional and states no rule that a request must send
one. This operation itself was not sent an empty body. On 2026-12-17 (UTC), in a development
tenant, the AppBackend, DataBuildToolJob and EventSchemaSet updates (Fabric 151, 194 and 275),
which take the same optional `displayName` and `description`, were each sent with an empty body,
and each answered 400 with error code `InvalidInput` and the detail `InvalidParameter`:
`UpdateArtifactRequest should have at least one valid field to update`. That detail names Fabric's
shared item update request rather than one item type, so the spec copy gives `dataPipeline.UpdateDataPipelineRequest`
`minProperties: 1` too, and the contract's body root carries `min_properties: 1`: a request must
send at least one of `displayName` and `description`.

## Upstream change

The spec copy was brought to `dataPipeline/swagger.json` paths["/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
