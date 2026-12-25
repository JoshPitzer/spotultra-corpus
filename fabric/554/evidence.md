---
plane: Fabric
spotultra_id: "554"
operation_id: Items_UpdateOrgAppDefinition
capability: apps/org-apps/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/orgApps/{orgAppId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 554 — Items_UpdateOrgAppDefinition

## Spec source

`tools/sources/authoring/apps/actions/org-apps.json` — the operation located by `"x-spotultra-spotultra-id": "554"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/apps/actions/org-apps.json` (spec record)

"Overrides the definition for the specified OrgApp. This API supports long running operations (LRO)." (`paths["/v1/workspaces/{workspaceId}/orgApps/{orgAppId}/updateDefinition"]["post"].summary`, `paths["/v1/workspaces/{workspaceId}/orgApps/{orgAppId}/updateDefinition"]["post"].description`)
"Updating the OrgApp's definition does not affect its sensitivity label." (`paths["/v1/workspaces/{workspaceId}/orgApps/{orgAppId}/updateDefinition"]["post"].description`)
Permissions: "The caller must have *read and write* permissions for the OrgApp." (`paths["/v1/workspaces/{workspaceId}/orgApps/{orgAppId}/updateDefinition"]["post"].description`)
Required Delegated Scopes: "Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/orgApps/{orgAppId}/updateDefinition"]["post"].description`)
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/orgApps/{orgAppId}/updateDefinition`, with an optional `updateMetadata` query parameter — "When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file." (`paths["/v1/workspaces/{workspaceId}/orgApps/{orgAppId}/updateDefinition"]["post"].parameters[2].description`)
Other status codes: "Common error codes: OperationNotSupportedForItem - Operation not supported for requested item.; CorruptedPayload - The provided payload is corrupted." (`paths["/v1/workspaces/{workspaceId}/orgApps/{orgAppId}/updateDefinition"]["post"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/orgapp/items/update-org-app-definition

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
URI parameters: `workspaceId` (path, required, uuid); `orgAppId` (path, required, uuid); `updateMetadata` (query, optional, boolean).
Request body (`UpdateOrgAppDefinitionRequest`): `definition` (required) — an `OrgAppPublicDefinition` with `format` and a `parts` array of `OrgAppPublicDefinitionPart` (`path`, `payload`, `payloadType`).
Responses: `200 OK` when the request completes, with no body. `202 Accepted` when the definition update has been accepted and is still in progress, with `Location`, `x-ms-operation-id`, and `Retry-After` headers.
429 Too Many Requests: rate limit exceeded, with `Retry-After` header.

## Service behaviour

On 2026-12-24 (UTC), in a development tenant, this operation was sent with `definition.format` `OrgAppV1`. It was refused with 400 `InvalidDefinitionFormat`. With `definition.format` left out, the update succeeded.
