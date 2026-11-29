---
plane: Fabric
spotultra_id: "115"
operation_id: Items_ListAnomalyDetectors
capability: anomaly-detectors/anomaly-detector/list
method: GET
path: /v1/workspaces/{workspaceId}/anomalyDetectors
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 115 — Items_ListAnomalyDetectors

## 1. Taking inventory of a workspace's anomaly detectors

A workspace owner wants to know exactly which anomaly detectors have been set up in their workspace before deciding whether a new monitoring scenario needs a new detector or can reuse an existing one. Listing the workspace's AnomalyDetector items gives them the full set, including display names and descriptions, without having to guess IDs or ask around.

## 2. Locating a detector's ID before working with it further

An analyst needs to fetch, update, or export the definition of a specific anomaly detector but only knows it by name, not by its ID. Running this listing operation against the workspace returns each detector's ID alongside its display name, letting them pick out the right one before calling an ID-based operation.

## 3. Auditing what a workspace viewer can see

A team lead wants to confirm what a colleague with viewer-level access to a workspace is able to see among its anomaly detectors, as part of a routine access check. Since this operation only requires the viewer workspace role, running it reflects exactly the anomaly detector visibility that role grants, folder by folder if needed via the root folder filter.
