---
plane: Fabric
spotultra_id: "117"
operation_id: Items_DeleteAnomalyDetector
capability: anomaly-detectors/anomaly-detector/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 117 — Items_DeleteAnomalyDetector

## Commonly confused with

### Fabric 115 — Items_ListAnomalyDetectors

This sibling reads a list of every AnomalyDetector in a workspace; it makes no state change and removes nothing.

Choose Fabric 115 when: you want to see what anomaly detectors exist in a workspace.
Choose this operation when: you already know which one anomaly detector to remove and want it deleted.

### Fabric 116 — Items_CreateAnomalyDetector

This sibling creates a brand-new AnomalyDetector in a workspace; it adds an item rather than removing one.

Choose Fabric 116 when: you want to add a new anomaly detector to a workspace.
Choose this operation when: you want to get rid of an anomaly detector that already exists.

### Fabric 118 — Items_GetAnomalyDetector

This sibling reads the properties of one specific AnomalyDetector; it makes no state change and does not remove the item.

Choose Fabric 118 when: you want to look up or confirm details about one anomaly detector without touching it.
Choose this operation when: you want that anomaly detector removed, not just inspected.

### Fabric 119 — Items_UpdateAnomalyDetector

This sibling changes the display name or description of an existing AnomalyDetector; the item continues to exist afterward.

Choose Fabric 119 when: you want to rename or re-describe an anomaly detector but keep it in place.
Choose this operation when: you don't want the anomaly detector to exist anymore.

### Fabric 120 — Items_GetAnomalyDetectorDefinition

This sibling reads the underlying definition content of an existing AnomalyDetector; it makes no state change and does not remove the item.

Choose Fabric 120 when: you want to retrieve or export an anomaly detector's definition for inspection or CI/CD purposes.
Choose this operation when: you want the anomaly detector itself removed, not its definition retrieved.

### Fabric 121 — Items_UpdateAnomalyDetectorDefinition

This sibling overwrites the definition content of an existing AnomalyDetector; the item itself continues to exist afterward under the same ID.

Choose Fabric 121 when: you want to replace or update what an anomaly detector's definition contains while keeping the item.
Choose this operation when: you want the anomaly detector item removed entirely, not its definition replaced.
