---
plane: Fabric
spotultra_id: "116"
operation_id: Items_CreateAnomalyDetector
capability: anomaly-detectors/anomaly-detector/create
method: POST
path: /v1/workspaces/{workspaceId}/anomalyDetectors
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 116 — Items_CreateAnomalyDetector

## Use this when

- You want to set up a brand-new anomaly detector item in a workspace so a team can start monitoring a time series for unusual values.
- You want to create the anomaly detector and, in the same step, point it at the exact data it should watch — for example a table in a KQL database — along with which detection algorithm and sensitivity to use.
- You want a placeholder anomaly detector created now, with its display name and description set, so its detection configuration can be filled in afterward.
- You want the new anomaly detector filed into a particular folder in the workspace rather than sitting at the workspace root.
- You want a new anomaly detector to carry a specific sensitivity label as soon as it's created, and you want to control whether creation should fail outright if that label can't be applied.
- You're standing up a monitoring workflow as part of a deployment or automation and need to provision the anomaly detector item itself before configuring or running it.
- You want to give the new anomaly detector a description so teammates browsing the workspace understand what it watches for and why it exists.
