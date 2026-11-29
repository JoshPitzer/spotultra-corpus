---
plane: Fabric
spotultra_id: "115"
operation_id: Items_ListAnomalyDetectors
capability: anomaly-detectors/anomaly-detector/list
method: GET
path: /v1/workspaces/{workspaceId}/anomalyDetectors
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 115 — Items_ListAnomalyDetectors

## Commonly confused with

### Fabric 116 — Items_CreateAnomalyDetector

This sibling creates a new AnomalyDetector item in a workspace; it writes tenant state instead of reading existing items.

Choose Fabric 116 when: you need to add a brand-new anomaly detector to a workspace.
Choose this operation when: you only need to see the anomaly detectors that already exist in a workspace.

### Fabric 117 — Items_DeleteAnomalyDetector

This sibling permanently removes one specific AnomalyDetector item, identified by its ID, from a workspace.

Choose Fabric 117 when: you need to delete a specific anomaly detector you've already identified.
Choose this operation when: you need to find or enumerate anomaly detectors, not remove one.

### Fabric 118 — Items_GetAnomalyDetector

This sibling fetches the properties of one specific AnomalyDetector item by its ID, not the full set of items in a workspace.

Choose Fabric 118 when: you already know which anomaly detector you want and need just its details.
Choose this operation when: you don't yet know the specific item's ID and need the full list to find it.

### Fabric 119 — Items_UpdateAnomalyDetector

This sibling changes the display name or description of one specific AnomalyDetector item; it writes rather than reads.

Choose Fabric 119 when: you need to rename or re-describe a specific anomaly detector you've already identified.
Choose this operation when: you only need to see which anomaly detectors exist, not modify one.

### Fabric 120 — Items_GetAnomalyDetectorDefinition

This sibling retrieves the underlying definition (the CI/CD-style payload contents) of one specific AnomalyDetector item, not the workspace's list of items.

Choose Fabric 120 when: you need the internal definition/configuration of a specific anomaly detector you already know.
Choose this operation when: you need to discover which anomaly detectors exist in a workspace, not retrieve one's internal definition.

### Fabric 121 — Items_UpdateAnomalyDetectorDefinition

This sibling overwrites the underlying definition of one specific AnomalyDetector item; it writes rather than reads and requires knowing the item's ID beforehand.

Choose Fabric 121 when: you need to replace the definition/configuration of a specific anomaly detector you already know.
Choose this operation when: you only need to see which anomaly detectors exist in a workspace, not change one's definition.
