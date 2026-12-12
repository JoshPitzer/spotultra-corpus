---
plane: Fabric
spotultra_id: "116"
operation_id: Items_CreateAnomalyDetector
capability: anomaly-detectors/anomaly-detector/create
method: POST
path: /v1/workspaces/{workspaceId}/anomalyDetectors
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 116 — Items_CreateAnomalyDetector

## Operation

POST `/v1/workspaces/{workspaceId}/anomalyDetectors` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new AnomalyDetector item inside a specific Fabric workspace. An AnomalyDetector is its own Fabric item type (alongside item types like Lakehouse, Notebook, or Warehouse) used to detect anomalies in a time series read from a Fabric data source. The only required input is a `displayName`; the caller may also supply a `description` (up to 256 characters) and a `folderId` to place the new item in a specific workspace folder instead of the workspace root.

Optionally, the create request can include a `definition` that fully configures the detector at creation time, rather than creating an empty item to be configured later. The definition is submitted as one or more base64-encoded parts, the key one being `Configurations.json`, which describes which time series to monitor (currently a table in a KQL database, identified by workspace ID, artifact ID, and the timestamp/instance/value columns), which detection algorithm to use (for example Spectral Residual, PCA, HBOS, or k-nearest-neighbors, each with tunable parameters), and detection behavior such as a confidence threshold and whether detected anomalies are automatically published. The caller can also request that a sensitivity label be applied to the new item, choosing whether the create should fail if the label can't be applied or should proceed anyway.

Because item creation can take time, this operation is a long-running operation: it may return immediately with the finished item, or it may return a 202 indicating that provisioning is still in progress, with headers to poll for completion.

## What it returns or changes

On success, this operation adds a new AnomalyDetector item to the target workspace's item inventory. A 201 response returns the created item: its `id`, `displayName`, `description`, `type` (`AnomalyDetector`), `workspaceId`, `folderId`, any `tags`, its `defaultIdentity`, and its `sensitivityLabel` if one was applied. A 202 response means the item is still being provisioned; the response's `Location` and `x-ms-operation-id` headers let the caller track the long-running operation to completion, and `Retry-After` states how long to wait before polling again.

Notable optional inputs that change the outcome: `folderId` places the item in a specific folder instead of the workspace root; `definition` pre-configures the detector's data source, model, and detection settings instead of leaving it empty; `sensitivityLabelSettings` attaches a sensitivity label and controls whether a labeling failure blocks the create (`ApplyOrFail`, the default) or is ignored (`Ignore`).

## Who can call it and at what scope

This operation is scoped to one named workspace, not tenant-wide: it creates the item only in the workspace identified by the `workspaceId` path parameter, and success or failure depends on that workspace alone. The caller must hold the *contributor* role in that specific workspace. The required delegated scope is `Item.ReadWrite.All`. Supported identity: User only — service principals and managed identities are not supported for this operation.

## Limitations

The AnomalyDetector item type is currently in Preview. The workspace targeted by the create must be on a supported Fabric capacity, or the create fails. A 429 response (rate limit exceeded) includes a `Retry-After` header stating how long to wait before retrying. The operation can complete synchronously (201) or asynchronously as a long-running operation (202); no other rate-limit or pagination behavior is stated.

Deprecated: Microsoft is retiring Fabric Anomaly Detection. It is deprecated from December 2026 and will be retired in January 2027; Microsoft gives no exact day. There is no replacement operation.
