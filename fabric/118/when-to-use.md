---
plane: Fabric
spotultra_id: "118"
operation_id: Items_GetAnomalyDetector
capability: anomaly-detectors/anomaly-detector/get
method: GET
path: /v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 118 — Items_GetAnomalyDetector

## Use this when

- You have the ID of a specific anomaly detector and want to look up its current display name, description, or other properties.
- You want to confirm an anomaly detector still exists in a given workspace before referencing it elsewhere.
- You need to check which sensitivity label is currently applied to a specific anomaly detector.
- You want to see which tags are currently applied to one particular anomaly detector.
- You want to find out which folder a specific anomaly detector currently lives in within its workspace.
- You need to check the default identity configured on a specific anomaly detector.
- You're building an automated check or report that verifies the metadata of an anomaly detector you already know the ID of.
