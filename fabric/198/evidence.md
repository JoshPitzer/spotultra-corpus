---
plane: Fabric
spotultra_id: "198"
operation_id: Items_UpdateDataBuildToolJobDefinition
capability: data-factory/data-build-tool-job/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 198 — Items_UpdateDataBuildToolJobDefinition

## Spec source

`tools/sources/authoring/data-factory/actions/data-build-tool-job.json` — the operation located by `"x-spotultra-spotultra-id": "198"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/data-factory/actions/data-build-tool-job.json` (spec record)

Overrides the definition for the specified DataBuildToolJob. (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/updateDefinition"]["post"].summary`)
DataBuildToolJob item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/updateDefinition"]["post"].description`)
This API supports long running operations (LRO). (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/updateDefinition"]["post"].description`)
"Updating the DataBuildToolJob's definition, does not affect its sensitivity label." (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/updateDefinition"]["post"].description`)
Permissions: the caller must have *read and write* permissions for the DataBuildToolJob. (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/updateDefinition"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/updateDefinition"]["post"].description`)
URI parameters: dataBuildToolJobId (path, required, uuid); workspaceId (path, required, uuid); updateMetadata (query, optional, boolean) — "When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file." (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/updateDefinition"]["post"].parameters[2].description`)
Responses: 200 OK — "Request completed successfully" (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/updateDefinition"]["post"].responses["200"].description`) (no body); 202 Accepted — "Update definition is in progress," (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/updateDefinition"]["post"].responses["202"].description`) with Location, x-ms-operation-id, and Retry-After headers.

### https://learn.microsoft.com/en-us/rest/api/fabric/databuildtooljob/items/update-data-build-tool-job-definition

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/updateDefinition, with optional query parameter `updateMetadata`.
Request body: definition (required, DataBuildToolJobPublicDefinition) — the full definition object with `parts`.
429 response returns a Retry-After header.
Other status codes: OperationNotSupportedForItem - Operation not supported for requested item; CorruptedPayload - The provided payload is corrupted.

## Request contract — the definition format is not a dispatchable value

The service accepts no `definition.format` for a dbt job. The spec's closed value set names one
value, `DataBuildToolJobV1`, and Microsoft refuses it with `400 InvalidDefinitionFormat` —
"Requested item definition format is invalid" — while the identical request with the member
omitted returns `200`. The read at fabric/195 returns no `definition.format` for a dbt job at all.

`body:definition.format` is therefore absent from this operation's request shape, its contract and
its value directory, and is not replaced with an open string or another format token. The request
shape uses a request-only copy of the captured definition object, so fabric/195's response and its
enum keep the member.

The `definition.parts` item members are as captured: the rule that every part carries all three
members is declared on the Data Pipeline family and is not generalized to this item type.

Microsoft's published article names the content part `dbtjob-content.json`, while the service
returns and accepts `dbt-content.json`. Use `dbt-content.json`.

## Service behaviour

On 2026-12-23 and 2026-12-24 (UTC), in a development tenant, a create (fabric/191) with the article's name for the content part was refused with 400 `UnknownError`. An update with only `dbt-content.json` deleted the dbt project files, and the next run failed. Updates without the profile or the project kept the stored one, and a command that was sent replaced the stored one.
