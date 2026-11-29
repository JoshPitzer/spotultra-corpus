---
plane: Fabric
spotultra_id: "390"
operation_id: Items_GetKQLDashboardDefinition
capability: kql/kql-dashboard/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 390 — Items_GetKQLDashboardDefinition

## Spec source

`tools/sources/authoring/kql/actions/kql-dashboard.json` — the operation located by `"x-spotultra-spotultra-id": "390"` on the fabric plane.

## Documentation sources

### `tools/sources/authoring/kql/actions/kql-dashboard.json` (spec record)

Permissions: the caller must have *read and write* permissions for the KQL dashboard. (`paths["/v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}/getDefinition"]["post"].description`)
Required Delegated Scopes: KQLDashboard.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}/getDefinition"]["post"].description`)
URI parameter `format` (string, optional): "The format of the KQL dashboard public definition." (`paths["/v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}/getDefinition"]["post"].parameters[2].description`)
Responses: `200 OK` returns a `KQLDashboardDefinitionResponse` object. `202 Accepted` means "Retrieving the definition is in progress," (`paths["/v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}/getDefinition"]["post"].responses["202"].description`) with `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking the long-running operation.

### https://learn.microsoft.com/en-us/rest/api/fabric/kqldashboard/items/get-kql-dashboard-definition

Returns the specified KQL dashboard public definition. This API supports long running operations (LRO).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}/getDefinition`, with optional query parameter `format`.
`KQLDashboardDefinitionResponse` contains a `definition` (`KQLDashboardDefinition`) object, which contains `format` and `parts` (array of `KQLDashboardDefinitionPart`, each with `path`, `payload`, and `payloadType`). The example response returns several `parts`, each with a string `path`, a base64-encoded string `payload` and `payloadType` `InlineBase64`, the only value the contract defines.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error code: `OperationNotSupportedForItem` — operation not supported for requested item.

## Effect — non-mutating POST

This operation is a definition retrieval: it returns the definition the item already holds, and
no request member it accepts changes stored state. Its POST verb, and any long-running-operation
lifecycle it uses to deliver that answer, do not make it a write.

The captured source therefore declares `x-spotultra-effect: "read"` on this operation and the
contract carries top-level `effect: "read"`, exactly as the two inherited controls fabric/14 and
fabric/464 already do. The classification is declared per operation from that operation's own
evidence; it is never inferred from the HTTP method, and no other POST is reclassified by it.

Nothing else about this operation changes. The method, path, host, execution identity, request
members, response variants, lifecycle and pagination are all exactly as they were.
