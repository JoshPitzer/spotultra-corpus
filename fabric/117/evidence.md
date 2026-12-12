---
plane: Fabric
spotultra_id: "117"
operation_id: Items_DeleteAnomalyDetector
capability: anomaly-detectors/anomaly-detector/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 117 — Items_DeleteAnomalyDetector

## Spec source

`tools/sources/authoring/anomaly-detectors/actions/anomaly-detector.json` — the operation located by `"x-spotultra-spotultra-id": "117"` on the Fabric plane. Summary: "Deletes the specified AnomalyDetector." The description notes the AnomalyDetector item type is currently in Preview. Permissions: the caller must have *write* permissions for the AnomalyDetector. Required Delegated Scopes: `Item.ReadWrite.All`. Supported identities: User = Yes; Service principal and Managed identities = No. Path parameters `workspaceId` and `anomalyDetectorId` (both required uuid). Optional query parameter `hardDelete` (boolean): "Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it." Success response is `200` with no response body. Error codes listed under `default`: `ItemNotFound`, `InsufficientWorkspaceRole`, `FeatureNotAvailable` ("This could be due to the soft deletion feature not being available"), `UnsupportedItemType` ("This could be due to the soft deletion feature not supported by the requested item type"), `TenantSwitchDisabled` ("This could be due to the soft deletion feature being disabled by the tenant admin"), `InvalidTargetItemStateForSoftDeletion`, `InvalidParentItemStateForSoftDeletion`. The same file's sibling operations at `"x-spotultra-spotultra-id"` 115, 116, 118, 119, 120, 121 were also read for full context, confirming they share the same `/v1/workspaces/{workspaceId}/anomalyDetectors` resource family and the same Items_* operationId naming pattern.

## Documentation sources

### `tools/sources/authoring/anomaly-detectors/actions/anomaly-detector.json` (spec record)

Summary line: "Deletes the specified AnomalyDetector," (`paths["/v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}"]["delete"].summary`) with the same Preview note as the spec.

Permissions: "The caller must have *write* permissions for the AnomalyDetector." (`paths["/v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}"]["delete"].description`) Required Delegated Scopes: "Item.ReadWrite.All." Identity table matches the spec exactly: User = Yes; Service principal and Managed identities = No.

**Notes:** The spec and this documentation page agree. The soft-delete statements in this operation's cards are limited to what its own spec and documentation page state (that the item is soft-deleted "if the item type supports it" (`paths["/v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}"]["delete"].parameters[2].description`) when `hardDelete` is false or omitted, and permanently and unrecoverably deleted when `hardDelete` is true) — no source states a recycle-bin retention duration or a recovery UI for AnomalyDetector, and none is claimed.

### https://learn.microsoft.com/en-us/rest/api/fabric/anomalydetector/items/delete-anomaly-detector

The page is titled as the Items group's Delete Anomaly Detector operation, under Service: AnomalyDetector, API Version: v1 — the URL's service segment (`anomalydetector`) and the page body both confirm this page documents the AnomalyDetector item type specifically, not a same-named operation on a different item type.

Interface block confirms the exact request shape: `DELETE https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}` with the optional-parameter variant `?hardDelete={hardDelete}`.

URI Parameters table matches the spec verbatim for `anomalyDetectorId`, `workspaceId`, and `hardDelete`, including the same hardDelete description text.

Responses table matches the spec verbatim: `200 OK` for a successful request; `429 Too Many Requests` with `Retry-After` header; and a catch-all entry for other status codes listing the same seven error codes in the same order and wording (`ItemNotFound`, `InsufficientWorkspaceRole`, `FeatureNotAvailable`, `UnsupportedItemType`, `TenantSwitchDisabled`, `InvalidTargetItemStateForSoftDeletion`, `InvalidParentItemStateForSoftDeletion`).

Two worked examples are given: a plain delete (`DELETE .../anomalyDetectors/{id}`, no query string) returning `200`, and a hard delete (`DELETE .../anomalyDetectors/{id}?hardDelete=True`) also returning `200`. Both confirm that omitting `hardDelete` performs the default (soft-delete-if-supported) path and that `hardDelete=True` is the way to request permanent deletion — no behavior beyond what the spec already states.

## Upstream change

The spec copy was brought to `anomalyDetector/swagger.json` paths["/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}"].delete in https://github.com/microsoft/fabric-rest-api-specs.git at commit `f9be01fed991e2cb7d96f003dbd0ca09efaf870a`, committed 2026-12-08 by tools/update-operations.

The contract did not change; only the spec text did.

## Deprecation

The operation description in the Fabric REST API specification (anomalyDetector/swagger.json, commit f9be01fe, 2026-12-08) carries a Deprecation Notice saying Microsoft Fabric Anomaly Detection is being retired: announced December 1, 2026, deprecated in December 2026 and retired in January 2027, with no day given for either date. After deprecation, creating detectors and reading or updating their definitions stop working; after retirement, existing detectors stop emitting events, remaining items are removed, and unsupported calls return HTTP 400 with error code OperationNotSupportedForItem. The 2026-12-12 upstream-refresh pass classed this as a notice rather than a deprecation; recorded as a deprecation by judgement.

- https://github.com/microsoft/fabric-rest-api-specs/blob/f9be01fed991e2cb7d96f003dbd0ca09efaf870a/anomalyDetector/swagger.json
