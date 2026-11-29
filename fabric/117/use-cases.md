---
plane: Fabric
spotultra_id: "117"
operation_id: Items_DeleteAnomalyDetector
capability: anomaly-detectors/anomaly-detector/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 117 — Items_DeleteAnomalyDetector

## 1. Retiring a monitoring setup that's no longer needed

A team decommissions a data pipeline and, as part of the cleanup, no longer needs the anomaly detector that was watching it for irregular values. Rather than leaving an unused item cluttering the workspace, they delete that specific AnomalyDetector by its ID so the workspace only contains items still in active use.

## 2. Removing a misconfigured anomaly detector

Someone created an anomaly detector with the wrong settings or attached to the wrong dataset and realizes it should never have been kept. Since this operation deletes exactly the one item named by its ID and workspace, they can remove the mistaken anomaly detector without disturbing anything else in the workspace.

## 3. Permanently wiping a test anomaly detector

An engineer built a throwaway anomaly detector purely to experiment with detection settings and now wants it gone for good, with no chance of it being recovered later. They call this operation with `hardDelete` set to true so the item is permanently and immediately removed rather than left in a recoverable, soft-deleted state.
