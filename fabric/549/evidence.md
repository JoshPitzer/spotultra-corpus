---
plane: Fabric
spotultra_id: "549"
operation_id: Items_CreateOrgApp
capability: apps/org-apps/create
method: POST
path: /v1/workspaces/{workspaceId}/orgApps
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 549 — Items_CreateOrgApp

## Spec source

`tools/sources/authoring/apps/actions/org-apps.json` — the operation located by `"x-spotultra-spotultra-id": "549"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/apps/actions/org-apps.json` (spec record)

"Creates an OrgApp in the specified workspace. This API supports long running operations (LRO)." (`paths["/v1/workspaces/{workspaceId}/orgApps"]["post"].summary`, `paths["/v1/workspaces/{workspaceId}/orgApps"]["post"].description`)
"To create an OrgApp with a public definition, refer to OrgApp article." (`paths["/v1/workspaces/{workspaceId}/orgApps"]["post"].description`)
Permissions: "The caller must have a *contributor* workspace role." (`paths["/v1/workspaces/{workspaceId}/orgApps"]["post"].description`)
Required Delegated Scopes: "Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/orgApps"]["post"].description`)
Limitations: "To create an OrgApp, the user must have the appropriate license. For more information see: Microsoft Fabric license types." (`paths["/v1/workspaces/{workspaceId}/orgApps"]["post"].description`)
Request body (`CreateOrgAppRequest`): `displayName` (required) — "The OrgApp display name. The display name must follow naming rules according to item type." (`definitions["orgApp.CreateOrgAppRequest"].properties.displayName.description`); `description` (optional, max 256 characters); `folderId` (optional) — "If not specified or null, the OrgApp is created with the workspace as its folder." (`definitions["orgApp.CreateOrgAppRequest"].properties.folderId.description`); `definition` (optional `OrgAppPublicDefinition`); `sensitivityLabelSettings` (optional).
Responses: 201 Created returns the created `OrgApp`. 202 Accepted — "Request accepted, OrgApp provisioning in progress." (`paths["/v1/workspaces/{workspaceId}/orgApps"]["post"].responses["202"].description`) — with `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking the long-running operation.
Other status codes: "Common error codes: InvalidItemType - Item type is invalid; ItemDisplayNameAlreadyInUse - Item display name is already used.; CorruptedPayload - The provided payload is corrupted.; WorkspaceItemsLimitExceeded - Workspace item limit exceeded." (`paths["/v1/workspaces/{workspaceId}/orgApps"]["post"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/orgapp/items/create-org-app

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/orgApps`.
429 Too Many Requests: rate limit exceeded, with `Retry-After` header.

## Upstream change

The spec copy was brought to `orgApp/swagger.json` paths["/workspaces/{workspaceId}/orgApps"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[201].members[+logicalId]`

## Service behaviour

On 2026-12-24 (UTC), in a development tenant, an app created with elements and no audience opened in the portal as an app without items. Another app with the same definition, and an audience that referred to its elements, showed them.

On 2026-12-25 (UTC), in a development tenant, this operation was sent with `definition.format` `OrgAppV1`. It was refused with 400 `InvalidDefinitionFormat`, and no item was left. With `definition.format` left out, creates succeeded.
