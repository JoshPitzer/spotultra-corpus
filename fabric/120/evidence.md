---
plane: Fabric
spotultra_id: "120"
operation_id: Items_GetAnomalyDetectorDefinition
capability: anomaly-detectors/anomaly-detector/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 120 — Items_GetAnomalyDetectorDefinition

## Spec source

`tools/sources/authoring/anomaly-detectors/actions/anomaly-detector.json` — the operation located by `"x-spotultra-spotultra-id": "120"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/anomaly-detectors/actions/anomaly-detector.json` (spec record)

- Summary: "Returns the specified AnomalyDetector definition." (`paths["/v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}/getDefinition"]["post"].summary`)
- "AnomalyDetector item is currently in Preview." (`paths["/v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}/getDefinition"]["post"].description`)
- "This API supports long running operations (LRO)." (`paths["/v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}/getDefinition"]["post"].description`)
- "When you get an AnomalyDetector's definition, the sensitivity label is not part of the definition." (`paths["/v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}/getDefinition"]["post"].description`)
- Permissions: "The caller must have *read and write* permissions for the AnomalyDetector." (`paths["/v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}/getDefinition"]["post"].description`)
- Required Delegated Scopes: "Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}/getDefinition"]["post"].description`)
- URI parameters: `workspaceId` (path, required, uuid), `anomalyDetectorId` (path, required, uuid), `format` (query, optional, enum `AnomalyDetectorDefinitionFormat` — "The format of the AnomalyDetector definition. Additional `format` types may be added over time." (`paths["/v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}/getDefinition"]["post"].parameters[2].description`)).
- Responses: 200 OK returns `AnomalyDetectorDefinitionResponse`; 202 Accepted — "Retrieving the definition is in progress," (`paths["/v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}/getDefinition"]["post"].responses["202"].description`) with `Location`, `x-ms-operation-id`, `Retry-After` headers; 429 Too Many Requests with `Retry-After` header; Other Status Codes — common error code `OperationNotSupportedForItem`.
- `AnomalyDetectorDefinitionFormat` enum value `AnomalyDetectorV1`: "Custom format for the AnomalyDetector definition, specifically designed to support CI/CD scenarios in Fabric." (`definitions["anomalyDetector.AnomalyDetectorDefinition"].properties.format["x-ms-enum"].values[0].description`)
- `AnomalyDetectorDefinitionPart` fields: `path` (part path), `payload` (part payload), `payloadType` (enum `PayloadType`, value `InlineBase64` — "Inline Base 64" (`definitions["common.PayloadType"]["x-ms-enum"].values[0].description`)).

### https://learn.microsoft.com/en-us/rest/api/fabric/anomalydetector/items/get-anomaly-detector-definition

The page title and breadcrumb place it under the `AnomalyDetector` service as the Get Anomaly Detector Definition operation of the Items group, so it documents the correct item type rather than a same-named operation of a different Fabric item.

- Microsoft Entra supported identities: User = Yes; Service principal and Managed identities = No.
- Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}/getDefinition`, optionally with `?format=AnomalyDetectorV1`.
- Sample response body (200) shows a `definition.parts` array with entries such as `Configurations.json` and `.platform`, each base64-encoded — a concrete illustration of the CI/CD-oriented, file-like definition content this operation retrieves.
- The documentation page matches the spec text verbatim.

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

## Upstream change

The spec copy was brought to `anomalyDetector/swagger.json` paths["/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}/getDefinition"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `f9be01fed991e2cb7d96f003dbd0ca09efaf870a`, committed 2026-12-08 by tools/update-operations.

The contract did not change; only the spec text did.

## Deprecation

The operation description in the Fabric REST API specification (anomalyDetector/swagger.json, commit f9be01fe, 2026-12-08) carries a Deprecation Notice saying Microsoft Fabric Anomaly Detection is being retired: announced December 1, 2026, deprecated in December 2026 and retired in January 2027, with no day given for either date. After deprecation, creating detectors and reading or updating their definitions stop working; after retirement, existing detectors stop emitting events, remaining items are removed, and unsupported calls return HTTP 400 with error code OperationNotSupportedForItem. The 2026-12-12 upstream-refresh pass classed this as a notice rather than a deprecation; recorded as a deprecation by judgement.

- https://github.com/microsoft/fabric-rest-api-specs/blob/f9be01fed991e2cb7d96f003dbd0ca09efaf870a/anomalyDetector/swagger.json
