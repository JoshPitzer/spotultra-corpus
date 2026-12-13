---
plane: Fabric
spotultra_id: "118"
operation_id: Items_GetAnomalyDetector
capability: anomaly-detectors/anomaly-detector/get
method: GET
path: /v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 118 — Items_GetAnomalyDetector

## Spec source

`tools/sources/authoring/anomaly-detectors/actions/anomaly-detector.json` — the operation located by `"x-spotultra-spotultra-id": "118"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/anomaly-detectors/actions/anomaly-detector.json` (spec record)

Summary: "Returns properties of the specified AnomalyDetector." (`paths["/v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}"]["get"].summary`)
Note: "AnomalyDetector item is currently in Preview." (`paths["/v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}"]["get"].description`)
Permissions: "The caller must have *read* permissions for the AnomalyDetector." (`paths["/v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}"]["get"].description`)
Required Delegated Scopes: "Item.Read.All or Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}"]["get"].description`)
URI parameters: `workspaceId` (path, required, uuid, "The workspace ID." (`paths["/v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}"]["get"].parameters[0].description`)); `anomalyDetectorId` (path, required, uuid, "The AnomalyDetector ID." (`paths["/v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}"]["get"].parameters[1].description`)).
Responses: `200 OK` returns an `AnomalyDetector` object, description "Request completed successfully." (`paths["/v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}"]["get"].responses["200"].description`); `429 Too Many Requests` returns `ErrorResponse` with a `Retry-After` header; `Other Status Codes` returns `ErrorResponse` with common error code "ItemNotFound - The requested item was not found." (`paths["/v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}"]["get"].responses.default.description`)
`ItemType` enumeration includes `AnomalyDetector` — "An Anomaly Detector." (`definitions["common.ItemType"]["x-ms-enum"].values[33].description`) — confirming this operation returns items of that specific type.

### https://learn.microsoft.com/en-us/rest/api/fabric/anomalydetector/items/get-anomaly-detector

The page title names the Get Anomaly Detector operation in the Items group, and the page gives `AnomalyDetector` as the service and v1 as the API version. Together these confirm that the page documents the AnomalyDetector item type specifically, not a same-named operation on a different item type.
Microsoft Entra supported identities: User = Yes; Service principal and Managed identities = No.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}`
Sample response body (200) shows fields: `id`, `displayName`, `description`, `type` ("AnomalyDetector"), `workspaceId`, `sensitivityLabel.id` — consistent with the spec's `common.Item` shape.
`AnomalyDetector` object definition table lists fields: `defaultIdentity` (Principal), `description`, `displayName`, `folderId`, `id`, `sensitivityLabel`, `tags` (ItemTag[]), `type` (ItemType), `workspaceId` — matching the spec's `common.Item` definition (id, displayName, description, type, workspaceId, folderId, tags, defaultIdentity, sensitivityLabel).

## Notes

The Microsoft Learn page matches the spec's summary, description, permissions, required delegated scopes, supported identities, parameters, and response codes. Beyond the abridged spec it gives a full response-body example and a field-by-field table for the `AnomalyDetector` object and its nested `Principal` subtypes (`UserPrincipal`, `ServicePrincipalPrincipal`, `ServicePrincipalProfilePrincipal`, `GroupPrincipal`, `EntireTenantPrincipal`), consistent with the spec's `common.Item`/`common.Principal` definitions.

## Upstream change

The spec copy was brought to `anomalyDetector/swagger.json` paths["/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `f9be01fed991e2cb7d96f003dbd0ca09efaf870a`, committed 2026-12-08 by tools/update-operations.

The contract did not change; only the spec text did.

## Deprecation

The operation description in the Fabric REST API specification (anomalyDetector/swagger.json, commit f9be01fe, 2026-12-08) carries a Deprecation Notice saying Microsoft Fabric Anomaly Detection is being retired: announced December 1, 2026, deprecated in December 2026 and retired in January 2027, with no day given for either date. After deprecation, creating detectors and reading or updating their definitions stop working; after retirement, existing detectors stop emitting events, remaining items are removed, and unsupported calls return HTTP 400 with error code OperationNotSupportedForItem. The 2026-12-12 upstream-refresh pass classed this as a notice rather than a deprecation; recorded as a deprecation by judgement.

- https://github.com/microsoft/fabric-rest-api-specs/blob/f9be01fed991e2cb7d96f003dbd0ca09efaf870a/anomalyDetector/swagger.json
