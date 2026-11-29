---
plane: Fabric
spotultra_id: "119"
operation_id: Items_UpdateAnomalyDetector
capability: anomaly-detectors/anomaly-detector/update
method: PATCH
path: /v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 119 — Items_UpdateAnomalyDetector

## Commonly confused with

### Fabric 115 — Items_ListAnomalyDetectors

This sibling lists every AnomalyDetector in a workspace and makes no state change; it doesn't update any item's name or description.

Choose Fabric 115 when: you want to see all the anomaly detectors in a workspace, or find one by browsing the list.
Choose this operation when: you already know which anomaly detector you have and want to change its name or description.

### Fabric 116 — Items_CreateAnomalyDetector

This sibling creates a brand-new AnomalyDetector in a workspace; it does not modify an item that already exists.

Choose Fabric 116 when: you need a new anomaly detector that doesn't exist yet.
Choose this operation when: the anomaly detector already exists and you just need to change its name or description.

### Fabric 117 — Items_DeleteAnomalyDetector

This sibling removes an AnomalyDetector from the workspace entirely; it does not rename or redescribe it.

Choose Fabric 117 when: you want the anomaly detector gone for good.
Choose this operation when: you want to keep the anomaly detector but change its name or description.

### Fabric 118 — Items_GetAnomalyDetector

This sibling reads the current properties of an AnomalyDetector and makes no change to it.

Choose Fabric 118 when: you just want to see the anomaly detector's current name, description, or other properties.
Choose this operation when: you want to change the name or description, not just view them.

### Fabric 120 — Items_GetAnomalyDetectorDefinition

This sibling reads the AnomalyDetector's underlying definition content (its configuration), not its `displayName` or `description`, and makes no change.

Choose Fabric 120 when: you want to inspect what the anomaly detector is actually configured to do.
Choose this operation when: you want to change the anomaly detector's name or description, not inspect its configuration.

### Fabric 121 — Items_UpdateAnomalyDetectorDefinition

This sibling overwrites the AnomalyDetector's underlying definition content (its configuration), not its `displayName` or `description`.

Choose Fabric 121 when: you need to change what the anomaly detector actually monitors or how it's configured.
Choose this operation when: you only need to change the anomaly detector's name or description, leaving its configuration untouched.
