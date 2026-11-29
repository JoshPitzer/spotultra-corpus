---
plane: Fabric
spotultra_id: "116"
operation_id: Items_CreateAnomalyDetector
capability: anomaly-detectors/anomaly-detector/create
method: POST
path: /v1/workspaces/{workspaceId}/anomalyDetectors
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 116 — Items_CreateAnomalyDetector

## Commonly confused with

### Fabric 115 — Items_ListAnomalyDetectors

This sibling reads the existing AnomalyDetector items already in a workspace; it creates nothing and requires only a *viewer* workspace role.

Choose Fabric 115 when: you want to see the anomaly detectors that already exist in a workspace.
Choose this operation when: you want to bring a new anomaly detector into existence.

### Fabric 117 — Items_DeleteAnomalyDetector

This sibling permanently or soft-removes one existing AnomalyDetector item by ID; it ends an item's life rather than starting one.

Choose Fabric 117 when: you want to remove an anomaly detector that's no longer needed.
Choose this operation when: you want to add a new anomaly detector to a workspace.

### Fabric 118 — Items_GetAnomalyDetector

This sibling fetches the properties of one already-existing AnomalyDetector by ID; it doesn't create anything and only needs read permission on that item.

Choose Fabric 118 when: you already have an anomaly detector and want to look up its current properties.
Choose this operation when: the anomaly detector doesn't exist yet and needs to be created.

### Fabric 119 — Items_UpdateAnomalyDetector

This sibling changes the `displayName` or `description` of an anomaly detector that already exists; it cannot change the detection configuration and cannot bring a new item into existence.

Choose Fabric 119 when: you need to rename or re-describe an anomaly detector you already created.
Choose this operation when: the anomaly detector doesn't exist yet and you need to create it in the first place.

### Fabric 120 — Items_GetAnomalyDetectorDefinition

This sibling reads back the detection configuration (data source, model, detection settings) of an anomaly detector that already exists; it never creates an item or sets its initial configuration.

Choose Fabric 120 when: you want to inspect how an existing anomaly detector is currently configured.
Choose this operation when: you're creating the anomaly detector for the first time, optionally supplying its initial configuration as part of that create.

### Fabric 121 — Items_UpdateAnomalyDetectorDefinition

This sibling overwrites the detection configuration of an anomaly detector that already exists; it requires the item to already be present and cannot create a new item.

Choose Fabric 121 when: you need to replace the data source, model, or detection settings of an anomaly detector you already created.
Choose this operation when: the anomaly detector doesn't exist yet — creating it is what makes an initial (or later replacement) configuration possible in the first place.
