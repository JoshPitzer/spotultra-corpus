---
plane: Fabric
spotultra_id: "121"
operation_id: Items_UpdateAnomalyDetectorDefinition
capability: anomaly-detectors/anomaly-detector/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 121 — Items_UpdateAnomalyDetectorDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}/updateDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation overrides the definition of one specific, already-existing AnomalyDetector item, replacing its configuration content wholesale rather than adjusting it in place. The definition is the item's actual content — for an AnomalyDetector this is its `Configurations.json` part, which names the Fabric data source to monitor (for example a KQL database table, timestamp column, and value column), the anomaly detection model and its algorithm and parameters, and the detection settings such as the confidence threshold and whether detected anomalies are auto-published. The caller supplies the full new definition as a set of base64-encoded parts, and the service replaces the item's existing definition with what was submitted.

Because this can be a long-running operation, the service may respond immediately with 200 once the update is complete, or it may respond with 202 and continue the update asynchronously, returning a `Location` header, an `x-ms-operation-id`, and a `Retry-After` interval so the caller can poll for completion.

Optionally, the caller can include a `.platform` file as one of the definition's parts and set the `updateMetadata` query parameter to true; when both are present, the service also updates the item's metadata (such as its display name and description) from the contents of that `.platform` file as part of the same call. Updating the definition does not affect the item's sensitivity label — that is preserved independently of this call.

## What it returns or changes

On success this changes tenant state: it overwrites the definition of the named AnomalyDetector item with the definition supplied in the request body. A 200 response means the replacement completed with no additional body; a 202 response means the replacement is still in progress and must be tracked via the LRO headers. The `updateMetadata` query parameter (boolean, optional) additionally controls whether the item's metadata is refreshed from a `.platform` part included in the request; when omitted or false, only the definition content changes and the item's existing metadata is left as-is.

## Who can call it and at what scope

This call is scoped to one specific AnomalyDetector item inside one named workspace — it does not act tenant-wide and does not touch any other item. The caller must have read and write permissions on that specific AnomalyDetector item. The required delegated scope is Item.ReadWrite.All. Supported identity: user (delegated). Service principals and managed identities are not supported for this operation.

## Limitations

The AnomalyDetector item type is currently in Preview. The service enforces a rate limit; a 429 response includes a `Retry-After` header indicating how long to wait before retrying. This operation supports long running operations (LRO); large or slow updates may return 202 and require polling rather than completing synchronously.

Deprecated: Microsoft is retiring Fabric Anomaly Detection. It is deprecated from December 2026 and will be retired in January 2027; Microsoft gives no exact day. There is no replacement operation.
