---
plane: Fabric
spotultra_id: "120"
operation_id: Items_GetAnomalyDetectorDefinition
capability: anomaly-detectors/anomaly-detector/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 120 — Items_GetAnomalyDetectorDefinition

## Commonly confused with

### Fabric 115 — Items_ListAnomalyDetectors

This sibling lists every AnomalyDetector item in a workspace, returning basic item entries for many items at once, rather than the definition content of one specific item.

Choose Fabric 115 when: you want to see which anomaly detectors exist in a workspace.
Choose this operation when: you already know which anomaly detector you want and need its full definition content.

### Fabric 116 — Items_CreateAnomalyDetector

This sibling creates a brand-new AnomalyDetector item in a workspace, optionally supplying an initial definition as part of the creation request, rather than reading an existing item's definition.

Choose Fabric 116 when: you need to create a new anomaly detector, possibly seeding it with a definition.
Choose this operation when: the anomaly detector already exists and you want to read its current definition.

### Fabric 117 — Items_DeleteAnomalyDetector

This sibling permanently removes an AnomalyDetector item from a workspace, rather than retrieving any of its content.

Choose Fabric 117 when: you want to remove an anomaly detector entirely.
Choose this operation when: you want to keep the item and retrieve its definition content.

### Fabric 118 — Items_GetAnomalyDetector

This sibling returns an AnomalyDetector item's basic properties — such as its display name, description, and workspace and folder placement — not its definition content.

Choose Fabric 118 when: you only need the item's name, description, or other basic properties.
Choose this operation when: you need the item's underlying definition parts, such as its configuration content.

### Fabric 119 — Items_UpdateAnomalyDetector

This sibling changes an AnomalyDetector item's display name or description, rather than reading or changing its definition content.

Choose Fabric 119 when: you want to rename or re-describe an anomaly detector.
Choose this operation when: you want to retrieve the item's definition content, not its name or description.

### Fabric 121 — Items_UpdateAnomalyDetectorDefinition

This sibling overwrites an AnomalyDetector item's definition content with new content supplied in the request, rather than retrieving the current definition.

Choose Fabric 121 when: you want to push new or changed definition content into an existing anomaly detector.
Choose this operation when: you want to read the definition content currently stored on the item, without changing it.
