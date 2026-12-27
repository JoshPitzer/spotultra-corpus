---
plane: Fabric
spotultra_id: "391"
operation_id: Items_UpdateKQLDashboardDefinition
capability: kql/kql-dashboard/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 391 — Items_UpdateKQLDashboardDefinition

## Spec source

`tools/sources/authoring/kql/actions/kql-dashboard.json` — the operation located by `"x-spotultra-spotultra-id": "391"` on the fabric plane.

## Documentation sources

### `tools/sources/authoring/kql/actions/kql-dashboard.json` (spec record)

Permissions: the caller must have *read and write* permissions for the KQL dashboard. (`paths["/v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}/updateDefinition"]["post"].description`)
Required Delegated Scopes: KQLDashboard.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}/updateDefinition"]["post"].description`)
URI parameter `updateMetadata` (boolean, optional): "When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file." (`paths["/v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}/updateDefinition"]["post"].parameters[2].description`)
Request body: `definition` (required, `KQLDashboardDefinition`, "KQL dashboard public definition object." (`definitions["kqlDashboard.KQLDashboardDefinition"].description`)).
Responses: `200 OK` — "Request completed successfully," (`paths["/v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}/updateDefinition"]["post"].responses["200"].description`) no body. `202 Accepted` means "Update definition is in progress," (`paths["/v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}/updateDefinition"]["post"].responses["202"].description`) with `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking the long-running operation.

### https://learn.microsoft.com/en-us/rest/api/fabric/kqldashboard/items/update-kql-dashboard-definition

Overrides the definition for the specified KQL dashboard. This API supports long running operations (LRO).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}/updateDefinition`, with optional query parameter `updateMetadata`.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error codes: `OperationNotSupportedForItem` — operation not supported for requested item; `CorruptedPayload` — the provided payload is corrupted.
The example request sends the required `definition` with its required `parts` array (each part a string `path`, a base64-encoded string `payload` and `payloadType` `InlineBase64`, the only allowed value) together with the optional boolean `updateMetadata` query parameter, returning status code 200.

## Service behaviour

On 2026-12-25 (UTC), in a development tenant, this operation was sent with `definition.format` `JSON`. It was refused with 400 `InvalidDefinitionFormat`. With `definition.format` left out, updates succeeded.
