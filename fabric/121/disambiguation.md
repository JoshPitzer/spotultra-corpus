---
plane: Fabric
spotultra_id: "121"
operation_id: Items_UpdateAnomalyDetectorDefinition
capability: anomaly-detectors/anomaly-detector/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 121 — Items_UpdateAnomalyDetectorDefinition

## Commonly confused with

### Fabric 115 — Items_ListAnomalyDetectors

This sibling lists the AnomalyDetector items that exist in a workspace; it reads item summaries and changes nothing.

Choose Fabric 115 when: you want to see which anomaly detectors exist in a workspace.
Choose this operation when: you already know which anomaly detector you want and need to overwrite its definition content.

### Fabric 116 — Items_CreateAnomalyDetector

This sibling creates a brand-new AnomalyDetector item in a workspace, optionally supplying an initial definition at creation time; it does not touch an item that already exists.

Choose Fabric 116 when: no anomaly detector exists yet and you need to create one.
Choose this operation when: the anomaly detector already exists and you need to replace its definition.

### Fabric 117 — Items_DeleteAnomalyDetector

This sibling removes an AnomalyDetector item entirely, along with its definition and metadata.

Choose Fabric 117 when: you want the anomaly detector gone for good.
Choose this operation when: you want to keep the anomaly detector but replace what it monitors and how.

### Fabric 118 — Items_GetAnomalyDetector

This sibling returns the AnomalyDetector item's properties (such as its ID, display name, and description), not its definition content, and changes nothing.

Choose Fabric 118 when: you just need the item's basic properties or want to confirm it exists.
Choose this operation when: you need to change what the detector actually monitors and how it detects anomalies.

### Fabric 119 — Items_UpdateAnomalyDetector

This sibling changes only the item's displayName and/or description; it never touches the definition (data source, model, or detection settings).

Choose Fabric 119 when: you only need to rename the detector or edit its description.
Choose this operation when: you need to change the detector's data source, model, parameters, or detection settings.

### Fabric 120 — Items_GetAnomalyDetectorDefinition

This sibling retrieves the AnomalyDetector's current definition content rather than overwriting it; it is a POST call that fetches, not one that writes new content.

Choose Fabric 120 when: you need to read out the detector's current configuration, for example to inspect it or use it as a starting point for edits.
Choose this operation when: you already have the new definition content ready and need to submit it to overwrite the detector's current configuration.
