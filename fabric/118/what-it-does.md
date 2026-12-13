---
plane: Fabric
spotultra_id: "118"
operation_id: Items_GetAnomalyDetector
capability: anomaly-detectors/anomaly-detector/get
method: GET
path: /v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 118 — Items_GetAnomalyDetector

## Operation

GET `/v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the properties of one specific AnomalyDetector item, identified by its ID, inside one named workspace. The caller supplies the workspace ID and the AnomalyDetector's own ID as path parameters and gets back that single item's metadata — it does not return a list, and it does not return the item's underlying definition or payload content, only its properties.

An AnomalyDetector is a Fabric item type currently in Preview. This operation is the standard "read one item's properties" call for that item type: given an ID a caller already has, it confirms the item exists and reports its current display name, description, workspace, folder, tags, default identity, and sensitivity label.

## What it returns or changes

On success (200), the response is an `AnomalyDetector` object with fields inherited from the common Fabric item shape: `id` (uuid), `displayName`, `description`, `type` (always `AnomalyDetector` for this item), `workspaceId` (uuid), `folderId` (uuid), `tags` (a list of applied tags, each with an id and display name), `defaultIdentity` (a Principal — user, service principal, service principal profile, group, or entire-tenant), and `sensitivityLabel` (an id referencing the applied sensitivity label). No request body is accepted, and this call changes no tenant state — it is read-only.

## Who can call it and at what scope

This call is scoped to one specific item in one named workspace, not tenant-wide: the caller must have *read* permissions for that particular AnomalyDetector. It does not require any broader workspace or tenant role. The required delegated scopes are `Item.Read.All` or `Item.ReadWrite.All`. Supported identity: User (Yes). Not supported: Service principal or Managed identity (No) — this operation can only be called on behalf of a signed-in user.

## Limitations

AnomalyDetector is currently a Preview item type. Rate limiting applies: a `429` response includes a `Retry-After` header. If the AnomalyDetector ID does not resolve to an existing item, the call returns an `ItemNotFound` error. No pagination applies, since this call returns a single item, not a collection.

Deprecated: Microsoft is retiring Fabric Anomaly Detection. It is deprecated from December 2026 and will be retired in January 2027; Microsoft gives no exact day. There is no replacement operation.
