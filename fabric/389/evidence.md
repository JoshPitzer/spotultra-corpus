---
plane: Fabric
spotultra_id: "389"
operation_id: Items_UpdateKQLDashboard
capability: kql/kql-dashboard/update
method: PATCH
path: /v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 389 — Items_UpdateKQLDashboard

## Spec source

`tools/sources/authoring/kql/actions/kql-dashboard.json` — the operation located by `"x-spotultra-spotultra-id": "389"` on the fabric plane.

## Documentation sources

### `tools/sources/authoring/kql/actions/kql-dashboard.json` (spec record)

Updates the properties of the specified KQL dashboard. (`paths["/v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}"]["patch"].summary`)
Permissions: the caller must have *read and write* permissions for the KQL dashboard. (`paths["/v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}"]["patch"].description`)
Required Delegated Scopes: KQLDashboard.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}"]["patch"].description`)
Request body (`UpdateKQLDashboardRequest`): `displayName` (optional, "The KQL dashboard display name. The display name must follow naming rules according to item type." (`definitions["kqlDashboard.UpdateKQLDashboardRequest"].properties.displayName.description`)), `description` (optional, "The KQL dashboard description. Maximum length is 256 characters." (`definitions["kqlDashboard.CreateKQLDashboardRequest"].properties.description.description`)).

### https://learn.microsoft.com/en-us/rest/api/fabric/kqldashboard/items/update-kql-dashboard

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `PATCH https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}`.
Responses: `200 OK` returns the updated `KQLDashboard` object.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error codes: `ItemNotFound` — the requested item was not found; `InvalidRequest` — invalid update request.
Example request updates `displayName` and `description`; the response reflects the new values alongside the dashboard's `id`, `type`, and `workspaceId`.

## Service behaviour

The upstream spec marks every request member optional and states no rule that a request must send
one. This operation itself was not sent an empty body. On 2026-12-17 (UTC), in a development
tenant, the AppBackend, DataBuildToolJob and EventSchemaSet updates (Fabric 151, 194 and 275),
which take the same optional `displayName` and `description`, were each sent with an empty body,
and each answered 400 with error code `InvalidInput` and the detail `InvalidParameter`:
`UpdateArtifactRequest should have at least one valid field to update`. That detail names Fabric's
shared item update request rather than one item type, so the spec copy gives `kqlDashboard.UpdateKQLDashboardRequest`
`minProperties: 1` too, and the contract's body root carries `min_properties: 1`: a request must
send at least one of `displayName` and `description`.

## Upstream change

The spec copy was brought to `kqlDashboard/swagger.json` paths["/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
