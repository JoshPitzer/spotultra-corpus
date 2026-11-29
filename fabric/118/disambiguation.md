---
plane: Fabric
spotultra_id: "118"
operation_id: Items_GetAnomalyDetector
capability: anomaly-detectors/anomaly-detector/get
method: GET
path: /v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 118 — Items_GetAnomalyDetector

## Commonly confused with

### Fabric 115 — Items_ListAnomalyDetectors

This sibling returns every AnomalyDetector item in a workspace as a paginated collection, not one specific item by ID.

Choose Fabric 115 when: you want to see all the anomaly detectors in a workspace, or you don't already know the specific item's ID.
Choose this operation when: you already have one anomaly detector's ID and want just that item's properties.

### Fabric 116 — Items_CreateAnomalyDetector

This sibling creates a brand-new AnomalyDetector item in a workspace, changing tenant state, rather than reading an existing one.

Choose Fabric 116 when: you need to create a new anomaly detector.
Choose this operation when: you want to read the properties of an anomaly detector that already exists.

### Fabric 117 — Items_DeleteAnomalyDetector

This sibling permanently or soft-deletes a specific AnomalyDetector item, removing it, rather than reading its properties.

Choose Fabric 117 when: you need to remove an anomaly detector.
Choose this operation when: you want to view an anomaly detector's properties without changing anything.

### Fabric 119 — Items_UpdateAnomalyDetector

This sibling changes a specific AnomalyDetector's `displayName` or `description`, writing tenant state, rather than only reading its current properties.

Choose Fabric 119 when: you need to rename an anomaly detector or change its description.
Choose this operation when: you only want to read the anomaly detector's current properties, not change them.

### Fabric 120 — Items_GetAnomalyDetectorDefinition

This sibling returns the anomaly detector's underlying definition/payload content (its CI/CD-style structural definition), not its item properties like display name or sensitivity label.

Choose Fabric 120 when: you need the anomaly detector's definition content, for example to export it or move it between environments.
Choose this operation when: you want the item's properties (display name, description, workspace, folder, tags, sensitivity label), not its definition content.

### Fabric 121 — Items_UpdateAnomalyDetectorDefinition

This sibling overwrites the anomaly detector's underlying definition/payload content, writing tenant state, rather than reading item properties.

Choose Fabric 121 when: you need to replace an anomaly detector's definition content.
Choose this operation when: you only want to read the item's current properties, not change its definition.
