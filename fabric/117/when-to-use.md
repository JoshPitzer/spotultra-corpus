---
plane: Fabric
spotultra_id: "117"
operation_id: Items_DeleteAnomalyDetector
capability: anomaly-detectors/anomaly-detector/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 117 — Items_DeleteAnomalyDetector

## Use this when

- You want to remove a specific anomaly detector from a workspace because it's no longer needed.
- You're cleaning up test or throwaway anomaly detectors after finishing an experiment.
- An anomaly detector was created by mistake or with the wrong settings and you want it gone.
- You're decommissioning a monitoring setup and need to get rid of the anomaly detector tied to it.
- You want the anomaly detector removed but recoverable for a while, so you leave the default (soft) delete in place instead of asking for a hard delete.
- You want the anomaly detector permanently and immediately wiped out, with no chance of getting it back, so you explicitly request a hard delete.
- You're tidying up a workspace by clearing out anomaly detectors that are no longer part of an active project.
