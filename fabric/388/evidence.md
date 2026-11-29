---
plane: Fabric
spotultra_id: "388"
operation_id: Items_GetKQLDashboard
capability: kql/kql-dashboard/get
method: GET
path: /v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 388 — Items_GetKQLDashboard

## Spec source

`tools/sources/authoring/kql/actions/kql-dashboard.json` — the operation located by `"x-spotultra-spotultra-id": "388"` on the fabric plane.

## Documentation sources

### `tools/sources/authoring/kql/actions/kql-dashboard.json` (spec record)

Returns properties of the specified KQL dashboard. (`paths["/v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}"]["get"].summary`)
Permissions: the caller must have *read* permissions for the KQL dashboard. (`paths["/v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}"]["get"].description`)
Required Delegated Scopes: KQLDashboard.Read.All or KQLDashboard.ReadWrite.All or Item.Read.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/kqldashboard/items/get-kql-dashboard

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}`.
Responses: `200 OK` returns a `KQLDashboard` object.
`KQLDashboard` fields: `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `sensitivityLabel`.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error code: `ItemNotFound` — the requested item was not found.

## Upstream change

The spec copy was brought to `kqlDashboard/swagger.json` paths["/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
