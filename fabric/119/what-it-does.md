---
plane: Fabric
spotultra_id: "119"
operation_id: Items_UpdateAnomalyDetector
capability: anomaly-detectors/anomaly-detector/update
method: PATCH
path: /v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 119 — Items_UpdateAnomalyDetector

## Operation

PATCH `/v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the metadata of one specific AnomalyDetector item that already exists in a specified workspace, identified by its ID. It changes the item's display name, its description, or both, in a single call.

The update touches only two fields: `displayName` and `description`. The display name must follow the naming rules for the AnomalyDetector item type, and the description has a maximum length of 256 characters. Both fields are optional in the request, so a caller can change just one of them without needing to resend the other.

This is strictly a properties update. It does not touch the AnomalyDetector's underlying definition or configured content, does not move it to a different folder, and does not add, change, or remove a sensitivity label. Any of those require a different operation.

AnomalyDetector is currently a Preview item type in Fabric, so this operation itself is subject to Preview terms and may change.

## What it returns or changes

On success (200), the response body is the full updated `AnomalyDetector` object, reflecting the new `displayName` and/or `description` alongside the item's other properties (`id`, `type`, `workspaceId`, `folderId`, `sensitivityLabel`, `tags`, `defaultIdentity`). The tenant-state change is limited to whichever of `displayName` and `description` were included in the request body — omitted fields are left unchanged.

## Who can call it and at what scope

This call is scoped to one specific AnomalyDetector item in one named workspace — it is not tenant-wide and does not affect any other item. The caller must have read and write permission on that specific AnomalyDetector item. The required delegated scope is Item.ReadWrite.All. Supported Microsoft Entra identity: User = Yes; Service principal and Managed identities = No — so this call can only be made by a signed-in user, not an unattended service principal or managed identity.

## Limitations

AnomalyDetector item is currently in Preview. The service enforces a rate limit; a 429 response includes a `Retry-After` header stating how many seconds to wait before retrying. The request body accepts only `displayName` and `description` — no other item properties can be changed through this operation.

Deprecated: Microsoft is retiring Fabric Anomaly Detection. It is deprecated from December 2026 and will be retired in January 2027; Microsoft gives no exact day. There is no replacement operation.
