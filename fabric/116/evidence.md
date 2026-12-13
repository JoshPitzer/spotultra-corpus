---
plane: Fabric
spotultra_id: "116"
operation_id: Items_CreateAnomalyDetector
capability: anomaly-detectors/anomaly-detector/create
method: POST
path: /v1/workspaces/{workspaceId}/anomalyDetectors
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 116 — Items_CreateAnomalyDetector

## Spec source

`tools/sources/authoring/anomaly-detectors/actions/anomaly-detector.json` — the operation located by `"x-spotultra-spotultra-id": "116"` on the Fabric plane. Summary: "Creates a AnomalyDetector in the specified workspace." Request body schema `anomalyDetector.CreateAnomalyDetectorRequest` requires `displayName` and accepts optional `description` (max 256 characters), `folderId`, `definition` (`anomalyDetector.AnomalyDetectorDefinition`, format `AnomalyDetectorV1`, `parts` array of `{path, payload, payloadType}` with `payloadType` fixed to `InlineBase64`), and `sensitivityLabelSettings` (`labelId`, `sensitivityLabelApplyStrategy` enum `ApplyOrFail`/`Ignore`, default `ApplyOrFail`). Responses: 201 returns an `anomalyDetector.AnomalyDetector` object (which composes `common.Item`: `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `sensitivityLabel`); 202 indicates the create is still provisioning (long-running operation) with `Location`, `x-ms-operation-id`, and `Retry-After` headers; 429 for rate limiting with `Retry-After`; default errors include `InvalidItemType`, `ItemDisplayNameAlreadyInUse`, `CorruptedPayload`, `WorkspaceItemsLimitExceeded`. Permissions: caller must have a *contributor* workspace role. Required delegated scope: `Item.ReadWrite.All`. Limitation stated: the workspace must be on a supported Fabric capacity. Entra identities: User = Yes; Service principal and Managed identities = No. `common.ItemType` enum confirms `AnomalyDetector` ("An Anomaly Detector.") is a distinct Fabric item type among many others (Lakehouse, Notebook, Warehouse, etc.), and the sibling GET/PATCH/DELETE/getDefinition/updateDefinition operations in the same file (`Items_ListAnomalyDetectors`, `Items_GetAnomalyDetector`, `Items_UpdateAnomalyDetector`, `Items_DeleteAnomalyDetector`, `Items_GetAnomalyDetectorDefinition`, `Items_UpdateAnomalyDetectorDefinition`) all key off the same `anomalyDetectorId` under this create operation's base path.

## Documentation sources

### `tools/sources/authoring/anomaly-detectors/actions/anomaly-detector.json` (spec record)

"Creates a AnomalyDetector in the specified workspace." (`paths["/v1/workspaces/{workspaceId}/anomalyDetectors"]["post"].summary`) — matches the spec summary verbatim.
"AnomalyDetector item is currently in Preview." (`paths["/v1/workspaces/{workspaceId}/anomalyDetectors"]["post"].description`) "This API supports long running operations (LRO)." (`paths["/v1/workspaces/{workspaceId}/anomalyDetectors"]["post"].description`) "To create an AnomalyDetector with a definition, refer to the [AnomalyDetector] article." (`paths["/v1/workspaces/{workspaceId}/anomalyDetectors"]["post"].description`)
Permissions: "The caller must have a *contributor* workspace role." (`paths["/v1/workspaces/{workspaceId}/anomalyDetectors"]["post"].description`) Required Delegated Scopes: "Item.ReadWrite.All."
Limitations: "To create an AnomalyDetector, the workspace must be on a supported Fabric capacity." (`paths["/v1/workspaces/{workspaceId}/anomalyDetectors"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/anomalydetector/items/create-anomaly-detector?tabs=HTTP

The page's metadata gives its service as `AnomalyDetector`, and its title names the Create Anomaly Detector operation in the Items group of the AnomalyDetector REST API. The page therefore covers the AnomalyDetector item type specifically and matches `operationId Items_CreateAnomalyDetector`, rather than a page for a same-named operation of another item type.
Entra identities table: User = Yes; Service principal and Managed identities = No — matches the spec exactly.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/anomalyDetectors` — matches host and path.
Request Body table and Responses table match the spec's `CreateAnomalyDetectorRequest` fields and the 201/202/429/default response shapes exactly.
Sample request/response confirms a minimal create needs only `displayName` (with optional `description`), and that a create with `definition` includes a `Configurations.json` part plus a `.platform` part, both `InlineBase64`-encoded, matching the spec's `AnomalyDetectorDefinitionPart` shape.

### https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/anomalydetector-definition

The create operation's description links here as the format reference for AnomalyDetector definitions; the article covers no other item type.
`Configurations.json` (JSON, required) is the only part the article lists. Everything that sets up the detector lives in it, including what data it reads, which model it runs and how detection is tuned.
The `Configurations.json` payload (once base64-decoded) is a JSON document with a required `univariateConfigurations` array; each configuration names a Fabric data source to read a time series from (currently `KqlDb`, i.e. a KQL database table plus timestamp/instance/attribute columns), a model selection (algorithm such as `SR`, `PCA`, `HBOS`, `KNN`, plus optional tuning parameters), and detection settings (a `confidence` threshold 1–100 and an `autoPublish` flag for whether anomaly events are published).
This documentation detail goes beyond the abridged spec copy (which only exposes the generic `path`/`payload`/`payloadType` envelope) and does not contradict it — it explains what the opaque base64 payload represents once decoded.

The spec file and the Microsoft documentation agree for this operation.

## Upstream change

The spec copy was brought to `anomalyDetector/swagger.json` paths["/workspaces/{workspaceId}/anomalyDetectors"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `f9be01fed991e2cb7d96f003dbd0ca09efaf870a`, committed 2026-12-08 by tools/update-operations.

The contract did not change; only the spec text did.

## Deprecation

The operation description in the Fabric REST API specification (anomalyDetector/swagger.json, commit f9be01fe, 2026-12-08) carries a Deprecation Notice saying Microsoft Fabric Anomaly Detection is being retired: announced December 1, 2026, deprecated in December 2026 and retired in January 2027, with no day given for either date. After deprecation, creating detectors and reading or updating their definitions stop working; after retirement, existing detectors stop emitting events, remaining items are removed, and unsupported calls return HTTP 400 with error code OperationNotSupportedForItem. The 2026-12-12 upstream-refresh pass classed this as a notice rather than a deprecation; recorded as a deprecation by judgement.

- https://github.com/microsoft/fabric-rest-api-specs/blob/f9be01fed991e2cb7d96f003dbd0ca09efaf870a/anomalyDetector/swagger.json
