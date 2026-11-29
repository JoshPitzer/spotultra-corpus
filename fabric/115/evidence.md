---
plane: Fabric
spotultra_id: "115"
operation_id: Items_ListAnomalyDetectors
capability: anomaly-detectors/anomaly-detector/list
method: GET
path: /v1/workspaces/{workspaceId}/anomalyDetectors
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 115 — Items_ListAnomalyDetectors

## Spec source

`tools/sources/authoring/anomaly-detectors/actions/anomaly-detector.json` — the operation located by `"x-spotultra-spotultra-id": "115"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/anomaly-detectors/actions/anomaly-detector.json` (spec record)

Summary: "Returns a list of AnomalyDetectors from the specified workspace." (`paths["/v1/workspaces/{workspaceId}/anomalyDetectors"]["get"].summary`)

Preview notice: "AnomalyDetector item is currently in Preview (learn more)." (`paths["/v1/workspaces/{workspaceId}/anomalyDetectors"]["get"].description`)

"This API supports pagination." (`paths["/v1/workspaces/{workspaceId}/anomalyDetectors"]["get"].description`)

Permissions: "The caller must have a *viewer* workspace role." (`paths["/v1/workspaces/{workspaceId}/anomalyDetectors"]["get"].description`)

Required Delegated Scopes: "Workspace.Read.All or Workspace.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/anomalyDetectors"]["get"].description`)

URI parameters table matches the spec exactly: `workspaceId` (path, required, uuid); `continuationToken` (query, optional, string); `recursive` (query, optional, boolean, "Lists items in a folder and its nested folders, or just a folder only... The default value is true." (`paths["/v1/workspaces/{workspaceId}/anomalyDetectors"]["get"].parameters[1].description`)); `rootFolderId` (query, optional, uuid, "allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder." (`paths["/v1/workspaces/{workspaceId}/anomalyDetectors"]["get"].parameters[2].description`)).

### https://learn.microsoft.com/en-us/rest/api/fabric/anomalydetector/items/list-anomaly-detectors

The page title names the List Anomaly Detectors operation of the Items group, with Service AnomalyDetector and API Version v1 — confirms this page documents the AnomalyDetector item type specifically, not a same-named operation on a different item type.

Microsoft Entra supported identities: User = Yes; Service principal and Managed identities = No.

Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/anomalyDetectors`, with optional query parameters `recursive`, `rootFolderId`, `continuationToken`.

Responses: 200 OK returns `AnomalyDetectors`; 429 Too Many Requests returns `ErrorResponse` with a `Retry-After` header; other status codes return `ErrorResponse` with common error code `InvalidItemType - Invalid item type.`

Sample response shows a `value` array of AnomalyDetector objects, each with `id`, `displayName`, `description`, `type` ("AnomalyDetector"), `workspaceId`, and optional `sensitivityLabel`.

`AnomalyDetectors` definition: object with `value` (array of AnomalyDetector), `continuationToken`, `continuationUri` — matches `common.PaginatedResponse` composition in the spec.

`AnomalyDetector` definition fields: `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `sensitivityLabel` — matches `common.Item` fields inlined into the spec's `anomalyDetector.AnomalyDetector`.

## Notes

The Microsoft Learn page matches the spec's description, parameters, permissions, scopes, and identity support. Beyond the spec it gives the full response schema and a worked sample, which ground the field names stated above. This operation is a GET with no request body and changes no tenant state.

## Upstream change

The spec copy was brought to `anomalyDetector/swagger.json` paths["/workspaces/{workspaceId}/anomalyDetectors"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+logicalId]`
- `response.variants[200].members[value].items.members[+defaultIdentity.groupDetails.groupType]`
- `response.variants[200].members[value].items.members[+defaultIdentity.servicePrincipalDetails.aadAppId]`
- `response.variants[200].members[value].items.members[+defaultIdentity.servicePrincipalProfileDetails.parentPrincipal]`
- `response.variants[200].members[value].items.members[+defaultIdentity.userDetails.userPrincipalName]`
- `response.variants[200].discriminators`
