---
plane: Fabric
spotultra_id: "386"
operation_id: Items_CreateKQLDashboard
capability: kql/kql-dashboard/create
method: POST
path: /v1/workspaces/{workspaceId}/kqlDashboards
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 386 — Items_CreateKQLDashboard

## Spec source

`tools/sources/authoring/kql/actions/kql-dashboard.json` — the operation located by `"x-spotultra-spotultra-id": "386"` on the fabric plane.

## Documentation sources

### `tools/sources/authoring/kql/actions/kql-dashboard.json` (spec record)

Permissions: the caller must have a *contributor* workspace role. (`paths["/v1/workspaces/{workspaceId}/kqlDashboards"]["post"].description`)
Required Delegated Scopes: KQLDashboard.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/kqlDashboards"]["post"].description`)
Request body (`CreateKQLDashboardRequest`): `displayName` (required, "The KQL dashboard name. The display name must follow naming rules according to item type." (`definitions["kqlDashboard.CreateKQLDashboardRequest"].properties.displayName.description`)), `description` (optional, "The KQL dashboard description. Maximum length is 256 characters." (`definitions["kqlDashboard.CreateKQLDashboardRequest"].properties.description.description`)), `folderId` (optional, "If not specified or null, the KQL dashboard is created with the workspace as its folder." (`definitions["kqlDashboard.CreateKQLDashboardRequest"].properties.folderId.description`)), `definition` (optional `KQLDashboardDefinition`, "The KQL dashboard public definition." (`paths["/v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}/getDefinition"]["post"].parameters[2].description`)), `sensitivityLabelSettings` (optional).
Responses: `201 Created` returns a `KQLDashboard` object and a `Location` header with the URL of the newly created KQL dashboard. `202 Accepted` means "Request accepted, the KQL dashboard creation is in progress," (`paths["/v1/workspaces/{workspaceId}/kqlDashboards"]["post"].responses["202"].description`) with `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking the long-running operation.

### https://learn.microsoft.com/en-us/rest/api/fabric/kqldashboard/items/create-kql-dashboard

Creates a KQL dashboard in the specified workspace. This API supports long running operations (LRO). To create a KQL dashboard with definition, refer to the KQL dashboard definition article.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/kqlDashboards`.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error code: `InvalidItemType` — Invalid item type.
Example request creates a dashboard with just `displayName` and `description`; a second example shows creating one with a full `definition` (base64-encoded parts).

## Upstream change

The spec copy was brought to `kqlDashboard/swagger.json` paths["/workspaces/{workspaceId}/kqlDashboards"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[201].members[+logicalId]`

## Service behaviour

On 2026-12-25 (UTC), in a development tenant, this operation was sent with `definition.format` `JSON`. It was refused with 400 `InvalidDefinitionFormat`, and no item was left. With `definition.format` left out, creates succeeded.
