---
plane: Fabric
spotultra_id: "115"
operation_id: Items_ListAnomalyDetectors
capability: anomaly-detectors/anomaly-detector/list
method: GET
path: /v1/workspaces/{workspaceId}/anomalyDetectors
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 115 — Items_ListAnomalyDetectors

## Use this when

- I want to see every anomaly detector that exists in a specific workspace.
- I need to check whether a particular anomaly detector was already created in this workspace before creating a new one.
- I'm building an inventory of a workspace's items and need the anomaly detectors it contains, including ones tucked away in subfolders.
- I want to list only the anomaly detectors sitting directly in one folder of a workspace, without pulling in items from its subfolders.
- I need the IDs of the anomaly detectors in a workspace so I can look up or work with a specific one afterward.
- I'm auditing a workspace to confirm which anomaly detector items a viewer of that workspace can currently see.
- I need to page through a workspace's anomaly detectors because there are too many to return in one response.
