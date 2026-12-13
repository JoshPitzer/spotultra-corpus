---
plane: Fabric
spotultra_id: "117"
operation_id: Items_DeleteAnomalyDetector
capability: anomaly-detectors/anomaly-detector/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 117 — Items_DeleteAnomalyDetector

## Operation

DELETE `/v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation deletes one specific AnomalyDetector item, identified by its ID, from one specific workspace. The AnomalyDetector item type is currently in Preview. By default — when the `hardDelete` parameter is left out or set to `false` — the item is soft-deleted if the item type supports soft deletion, meaning it is removed from active use but may still be recoverable rather than being wiped immediately. Setting `hardDelete` to `true` instead performs a permanent, unrecoverable deletion in the same call.

The call targets exactly one AnomalyDetector by its `anomalyDetectorId` within exactly one workspace identified by `workspaceId`. It does not accept a filter, a name, or a batch of IDs — it removes the single item the caller names.

## What it returns or changes

On success the response is `200 OK` with no response body — there is nothing to read back, only confirmation that the delete was accepted and applied. The tenant-state change is the removal of the named AnomalyDetector item from the workspace: soft-deleted (recoverable, if the item type supports it) by default, or permanently and irrecoverably deleted when the optional `hardDelete=true` query parameter is supplied.

## Who can call it and at what scope

This operation is scoped to one specific AnomalyDetector item inside one named workspace — it is not tenant-wide and does not delete anything outside that single item. The caller must have *write* permissions for the AnomalyDetector being deleted. The required delegated scope is `Item.ReadWrite.All`. Supported identities: User is supported; service principal and managed identities are not supported for this operation.

## Limitations

The AnomalyDetector item type is in Preview. The operation may be rejected with `InsufficientWorkspaceRole` if the caller lacks the necessary workspace role, or with `FeatureNotAvailable`, `UnsupportedItemType`, or `TenantSwitchDisabled` if soft deletion isn't available, isn't supported for this item type, or has been disabled by the tenant admin. It can also fail with `InvalidTargetItemStateForSoftDeletion` or `InvalidParentItemStateForSoftDeletion` if the item or its parent isn't in a state that allows soft deletion. A `429` response indicates the service rate limit was exceeded, with a `Retry-After` header indicating how long to wait before retrying.

Deprecated: Microsoft is retiring Fabric Anomaly Detection. It is deprecated from December 2026 and will be retired in January 2027; Microsoft gives no exact day. There is no replacement operation.
