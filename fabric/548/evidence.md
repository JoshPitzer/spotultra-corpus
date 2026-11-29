---
plane: Fabric
spotultra_id: "548"
operation_id: Items_ListOrgApps
capability: apps/org-apps/list
method: GET
path: /v1/workspaces/{workspaceId}/orgApps
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 548 — Items_ListOrgApps

## Spec source

`tools/sources/authoring/apps/actions/org-apps.json` — the operation located by `"x-spotultra-spotultra-id": "548"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/apps/actions/org-apps.json` (spec record)

"Returns a list of OrgApps from the specified workspace. This API supports pagination." (`paths["/v1/workspaces/{workspaceId}/orgApps"]["get"].summary`, `paths["/v1/workspaces/{workspaceId}/orgApps"]["get"].description`)
Permissions: "The caller must have a *viewer* workspace role." (`paths["/v1/workspaces/{workspaceId}/orgApps"]["get"].description`)
Required Delegated Scopes: "Workspace.Read.All or Workspace.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/orgApps"]["get"].description`)
`recursive`: "Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true." (`paths["/v1/workspaces/{workspaceId}/orgApps"]["get"].parameters[1].description`)
`rootFolderId`: "This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder." (`paths["/v1/workspaces/{workspaceId}/orgApps"]["get"].parameters[2].description`)
Response 200 returns an `OrgApps` object with a `value` array of `OrgApp` items, plus `continuationToken`/`continuationUri` "if there are no more records, it's removed from the response." (`definitions["common.PaginatedResponse"].properties.continuationToken.description`)
Each `OrgApp` item carries: `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `defaultIdentity`, `sensitivityLabel`, `tags`, and `properties` (an `OrgAppProperties` object with `oneLakeRootPath`, "OneLake path to the OrgApp root directory" (`definitions["orgApp.OrgAppProperties"].properties.oneLakeRootPath.description`)).
429 Too Many Requests: "The service rate limit was exceeded. The server returns a `Retry-After` header indicating, in seconds, how long the client must wait before sending additional requests." (`paths["/v1/workspaces/{workspaceId}/orgApps"]["get"].responses["429"].description`)
Other status codes: "Common error codes: InvalidItemType - Invalid item type." (`paths["/v1/workspaces/{workspaceId}/orgApps"]["get"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/orgapp/items/list-org-apps

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/orgApps`, with optional query parameters `recursive`, `rootFolderId`, and `continuationToken`.

## Upstream change

The spec copy was brought to `orgApp/swagger.json` paths["/workspaces/{workspaceId}/orgApps"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+logicalId]`
