---
plane: Fabric
spotultra_id: "121"
operation_id: Items_UpdateAnomalyDetectorDefinition
capability: anomaly-detectors/anomaly-detector/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 121 — Items_UpdateAnomalyDetectorDefinition

## Spec source

`tools/sources/authoring/anomaly-detectors/actions/anomaly-detector.json` — the operation located by `"x-spotultra-spotultra-id": "121"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/anomaly-detectors/actions/anomaly-detector.json` (spec record)

Summary: "Overrides the definition for the specified AnomalyDetector." (`paths["/v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}/updateDefinition"]["post"].summary`)
"AnomalyDetector item is currently in Preview." (`paths["/v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}/updateDefinition"]["post"].description`)
"This API supports long running operations (LRO)." (`paths["/v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}/updateDefinition"]["post"].description`)
"Updating the AnomalyDetector's definition, does not affect its sensitivity label." (`paths["/v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}/updateDefinition"]["post"].description`)
Permissions: "The caller must have *read and write* permissions for the AnomalyDetector." (`paths["/v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}/updateDefinition"]["post"].description`)
Required Delegated Scopes: "Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}/updateDefinition"]["post"].description`)
URI parameters confirm `workspaceId` (path, required, uuid), `anomalyDetectorId` (path, required, uuid), and `updateMetadata` (query, optional, boolean) with description: "When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file." (`paths["/v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}/updateDefinition"]["post"].parameters[2].description`)
Responses: 200 OK "Request completed successfully." (`paths["/v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}/updateDefinition"]["post"].responses["200"].description`); 202 Accepted "Request accepted. Update definition is in progress." (`paths["/v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}/updateDefinition"]["post"].responses["202"].description`) with headers Location, x-ms-operation-id, Retry-After; 429 Too Many Requests with Retry-After; other status codes cover `OperationNotSupportedForItem` and `CorruptedPayload`.

### https://learn.microsoft.com/en-us/rest/api/fabric/anomalydetector/items/update-anomaly-detector-definition

The page header confirms `- Service: AnomalyDetector`, `operationId` `updateanomalydetectordefinition`, and the URL `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}/updateDefinition` — this is the correct page for this exact operation, not a same-named-but-different-item-type page.
Entra identities: User = Yes; Service principal and Managed identities = No.
Request body requires a `definition` of type `AnomalyDetectorDefinition`.
The worked example sends `POST /v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}/updateDefinition` with the optional boolean `updateMetadata` query parameter and a body whose required `definition.parts` array holds a `Configurations.json` part and a `.platform` part, each an object with string `path`, `payload` and `payloadType` members (`InlineBase64` being the only `payloadType` the contract allows), alongside the optional string `definition.format` (whose only allowed value is `AnomalyDetectorV1`). It answers 202 with `Location`, `x-ms-operation-id`, and `Retry-After` headers.
This content matches the spec text verbatim.

### https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/anomalydetector-definition

Definition-format reference for AnomalyDetector items; it lists a single definition part.
`Configurations.json` (JSON, required) is the only part the article lists. Everything that sets up the detector lives in it, including what data it reads, which model it runs and how detection is tuned.
The root JSON shape (`univariateConfigurations`) holds one or more configurations, each naming a Fabric data source (for example a KQL database), a model selection (algorithm, version, parameters), and detection settings (confidence threshold, optional auto-publish of anomaly events).
This article is referenced from the spec's `format` and `AnomalyDetectorDefinition` definitions and confirms the shape of the `definition.parts[].payload` content this operation accepts, grounding the claims in what-it-does.md and use-cases.md that this operation overwrites the configuration, model and detection settings.
This page does not separately document the `.platform` file or `updateMetadata`; that behavior is grounded on the operation's own parameter description in both the spec and the operation doc page above, which state consistently that setting `updateMetadata=true` applies metadata from a `.platform` part included in the definition's `parts` array.

## Notes

The spec and the Microsoft documentation agree. This operation is a write: it overwrites the item's content.

## Upstream change

The spec copy was brought to `anomalyDetector/swagger.json` paths["/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}/updateDefinition"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `f9be01fed991e2cb7d96f003dbd0ca09efaf870a`, committed 2026-12-08 by tools/update-operations.

The contract did not change; only the spec text did.

## Deprecation

The operation description in the Fabric REST API specification (anomalyDetector/swagger.json, commit f9be01fe, 2026-12-08) carries a Deprecation Notice saying Microsoft Fabric Anomaly Detection is being retired: announced December 1, 2026, deprecated in December 2026 and retired in January 2027, with no day given for either date. After deprecation, creating detectors and reading or updating their definitions stop working; after retirement, existing detectors stop emitting events, remaining items are removed, and unsupported calls return HTTP 400 with error code OperationNotSupportedForItem. The 2026-12-12 upstream-refresh pass classed this as a notice rather than a deprecation; recorded as a deprecation by judgement.

- https://github.com/microsoft/fabric-rest-api-specs/blob/f9be01fed991e2cb7d96f003dbd0ca09efaf870a/anomalyDetector/swagger.json
