---
plane: Fabric
spotultra_id: "120"
operation_id: Items_GetAnomalyDetectorDefinition
capability: anomaly-detectors/anomaly-detector/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 120 — Items_GetAnomalyDetectorDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}/getDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves the definition of one specific AnomalyDetector item — the underlying content that makes up the item, packaged as a set of named, base64-encoded parts (for example a configuration file and the item's `.platform` file), rather than the item's display properties. It is aimed at CI/CD and source-control scenarios: the returned parts are the same structured content Fabric uses to represent the AnomalyDetector when it's exported, versioned, or redeployed.

The caller identifies the item by `workspaceId` and `anomalyDetectorId`, both required path parameters. An optional `format` query parameter selects the definition format to return; currently only `AnomalyDetectorV1` is supported, described as "specifically designed to support CI/CD scenarios in Fabric." The sensitivity label of the item is explicitly not included in the returned definition.

Because retrieving a definition can take time, this call is a long-running operation: it may return the result directly, or return a 202 Accepted with a `Location`, `x-ms-operation-id`, and `Retry-After` header so the caller can poll for completion. The AnomalyDetector item type is currently in Preview.

## What it returns or changes

Although the HTTP verb is POST, this is a content-retrieval operation, not a state change: it reads and returns the existing definition of the named item, and does not create, delete, or modify the AnomalyDetector or anything else in the tenant. A successful (200) response contains a `definition` object with a `format` (the definition format used) and a `parts` array, where each part has a `path` (its file-like location within the definition), a `payload` (the base64-encoded content), and a `payloadType` (currently only `InlineBase64`). The optional `format` parameter only selects which definition format is returned — it does not change the item.

## Who can call it and at what scope

This call is scoped to a single named AnomalyDetector item in a single named workspace, not tenant-wide: it returns the definition of exactly the item identified by `anomalyDetectorId` within `workspaceId`. The caller must have *read and write* permissions for that specific AnomalyDetector item. The required delegated scope is `Item.ReadWrite.All`. Supported identities: user authentication is supported; service principal and managed identity authentication are not supported for this operation.

## Limitations

The AnomalyDetector item type is currently in Preview. This API supports long-running operations: a request may return 202 Accepted while the definition is being retrieved, with `Retry-After` guidance for polling. A 429 response indicates the service rate limit was exceeded, with a `Retry-After` header. Retrieving a definition never includes the item's sensitivity label. Only the `AnomalyDetectorV1` definition format is currently available, though additional formats may be added over time.

Deprecated: Microsoft is retiring Fabric Anomaly Detection. It is deprecated from December 2026 and will be retired in January 2027; Microsoft gives no exact day. There is no replacement operation.
