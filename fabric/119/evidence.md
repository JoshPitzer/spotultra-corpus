---
plane: Fabric
spotultra_id: "119"
operation_id: Items_UpdateAnomalyDetector
capability: anomaly-detectors/anomaly-detector/update
method: PATCH
path: /v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 119 — Items_UpdateAnomalyDetector

## Spec source

`tools/sources/authoring/anomaly-detectors/actions/anomaly-detector.json` — the operation located by `"x-spotultra-spotultra-id": "119"` on the Fabric plane. This is the `patch` operation on path `/v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}`, operationId `Items_UpdateAnomalyDetector`. The request body schema `anomalyDetector.UpdateAnomalyDetectorRequest` has exactly two optional fields: `displayName` (string, must follow item-type naming rules) and `description` (string, max 256 characters). The 200 response schema is `anomalyDetector.AnomalyDetector`. Documented error codes are `ItemNotFound` and `InvalidRequest`, plus a 429 rate-limit response with a `Retry-After` header.

## Documentation sources

### `tools/sources/authoring/anomaly-detectors/actions/anomaly-detector.json` (spec record)

- Summary: "Updates the properties of the specified AnomalyDetector." (`paths["/v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}"]["patch"].summary`) Note: "AnomalyDetector item is currently in Preview." (`paths["/v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}"]["patch"].description`)
- Permissions: "The caller must have *read and write* permissions for the AnomalyDetector." (`paths["/v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}"]["patch"].description`)
- Required Delegated Scopes: "Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}"]["patch"].description`)
- URI Parameters: `anomalyDetectorId` (path, required, uuid) — "The AnomalyDetector ID." (`paths["/v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}"]["patch"].parameters[1].description`); `workspaceId` (path, required, uuid) — "The workspace ID." (`paths["/v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}"]["patch"].parameters[0].description`)
- Request Body (`UpdateAnomalyDetectorRequest`): `description` (string) — "The AnomalyDetector description. Maximum length is 256 characters." (`definitions["anomalyDetector.CreateAnomalyDetectorRequest"].properties.description.description`); `displayName` (string) — "The AnomalyDetector display name. The display name must follow naming rules according to item type." (`definitions["anomalyDetector.CreateAnomalyDetectorRequest"].properties.displayName.description`) No other fields are accepted in the request body — confirms the spec's claim that this operation touches only `displayName` and `description`, not the item's definition/content, folder, or sensitivity label.
- Responses: 200 OK returns an `AnomalyDetector` object; 429 Too Many Requests returns `ErrorResponse` with a `Retry-After` header; Other Status Codes: "ItemNotFound - The requested item was not found." (`paths["/v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}"]["patch"].responses.default.description`) and "InvalidRequest - Invalid update request." (`paths["/v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}"]["patch"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/anomalydetector/items/update-anomaly-detector

- The page title presents it as the Items group's Update Anomaly Detector REST API page for AnomalyDetector, and the service the page lists is AnomalyDetector — confirms this page is specific to the AnomalyDetector item type, not a generic or differently-typed item.
- Microsoft Entra supported identities: User = Yes; Service principal and Managed identities = No.
- Interface: `PATCH https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}`
- Sample request/response confirms behavior: a `PATCH /v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}` body carrying the optional string members `displayName` and `description`, the only members the request body accepts, returns 200 with the `AnomalyDetector` object reflecting the new `displayName` and `description`, alongside unchanged `type`, `workspaceId`, and `id`. No `definition`, `folderId`, or `sensitivityLabel` fields appear among the sample's changed fields, consistent with this operation not touching those aspects.
- The `AnomalyDetector` object definition on this page lists `defaultIdentity`, `description`, `displayName`, `folderId`, `id`, `sensitivityLabel`, `tags`, `type`, `workspaceId` as its full set of properties — the response returns the whole item resource, but the request body accepts only `displayName` and `description` for modification.

A second page, `https://learn.microsoft.com/en-us/rest/api/fabric/core/items/update-item`, documents a *different* operation — `PATCH /v1/workspaces/{workspaceId}/items/{itemId}` (the generic, item-type-agnostic Update Item endpoint under the "Core" service) — not `Items_UpdateAnomalyDetector`. It is not a source for any statement in these cards: its path and service segment ("core", "items/{itemId}") do not match this operation's path ("anomalyDetectors/{anomalyDetectorId}") or the "AnomalyDetector" service segment.

## Service behaviour

The upstream spec marks every request member optional and states no rule that a request must send
one. This operation itself was not sent an empty body. On 2026-12-17 (UTC), in a development
tenant, the AppBackend, DataBuildToolJob and EventSchemaSet updates (Fabric 151, 194 and 275),
which take the same optional `displayName` and `description`, were each sent with an empty body,
and each answered 400 with error code `InvalidInput` and the detail `InvalidParameter`:
`UpdateArtifactRequest should have at least one valid field to update`. That detail names Fabric's
shared item update request rather than one item type, so the spec copy gives `anomalyDetector.UpdateAnomalyDetectorRequest`
`minProperties: 1` too, and the contract's body root carries `min_properties: 1`: a request must
send at least one of `displayName` and `description`.

## Upstream change

The spec copy was brought to `anomalyDetector/swagger.json` paths["/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `f9be01fed991e2cb7d96f003dbd0ca09efaf870a`, committed 2026-12-08 by tools/update-operations.

The contract did not change; only the spec text did.

## Deprecation

The operation description in the Fabric REST API specification (anomalyDetector/swagger.json, commit f9be01fe, 2026-12-08) carries a Deprecation Notice saying Microsoft Fabric Anomaly Detection is being retired: announced December 1, 2026, deprecated in December 2026 and retired in January 2027, with no day given for either date. After deprecation, creating detectors and reading or updating their definitions stop working; after retirement, existing detectors stop emitting events, remaining items are removed, and unsupported calls return HTTP 400 with error code OperationNotSupportedForItem. The 2026-12-12 upstream-refresh pass classed this as a notice rather than a deprecation; recorded as a deprecation by judgement.

- https://github.com/microsoft/fabric-rest-api-specs/blob/f9be01fed991e2cb7d96f003dbd0ca09efaf870a/anomalyDetector/swagger.json
