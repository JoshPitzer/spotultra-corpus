---
plane: Fabric
spotultra_id: "118"
operation_id: Items_GetAnomalyDetector
capability: anomaly-detectors/anomaly-detector/get
method: GET
path: /v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 118 — Items_GetAnomalyDetector

## 1. Confirming an anomaly detector's current metadata

A workspace member has an anomaly detector's ID saved from an earlier automation run and wants to double-check its display name and description haven't drifted before referencing it in documentation. Calling this operation with the workspace ID and the anomaly detector's ID returns its current properties directly, without having to page through every item in the workspace.

## 2. Checking sensitivity labeling on a known item

A compliance-minded workspace admin needs to verify whether a particular anomaly detector, already identified by ID, has a sensitivity label applied and which one. This operation returns the `sensitivityLabel` field for that single item, giving a fast, targeted answer.

## 3. Verifying an item still exists before automating against it

A script that touches a specific anomaly detector by ID on a schedule wants to fail gracefully if the item has been removed. Calling this operation first confirms the item is still present (and reports its `workspaceId` and `folderId`) or surfaces an `ItemNotFound` error, letting the script decide what to do next.
