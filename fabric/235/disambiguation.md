---
plane: Fabric
spotultra_id: "235"
operation_id: Items_UpdateDigitalTwinBuilderFlowDefinition
capability: ontologies/digital-twin-builder-flow/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 235 — Items_UpdateDigitalTwinBuilderFlowDefinition

## Commonly confused with

### Fabric 229 — Items_ListDigitalTwinBuilderFlows

This sibling lists flows rather than updating one's definition.

Choose Fabric 229 when: the goal is to find which flows exist, perhaps to identify which one's definition needs replacing.
Choose this operation when: a specific flow's ID is known and its pipeline definition needs to be replaced.

### Fabric 230 — Items_CreateDigitalTwinBuilderFlow

This sibling creates a flow rather than updating an existing one's definition.

Choose Fabric 230 when: the flow doesn't exist yet.
Choose this operation when: the flow already exists and only its definition needs to be replaced.

### Fabric 231 — Items_DeleteDigitalTwinBuilderFlow

This sibling removes a flow rather than updating its definition.

Choose Fabric 231 when: the flow should no longer exist.
Choose this operation when: the flow should keep existing, with new pipeline logic replacing the old.

### Fabric 232 — Items_GetDigitalTwinBuilderFlow

This sibling retrieves basic properties (display name, description, parent reference) rather than replacing the definition.

Choose Fabric 232 when: only the flow's basic metadata needs to be viewed.
Choose this operation when: the flow's pipeline definition itself needs to be replaced.

### Fabric 233 — Items_UpdateDigitalTwinBuilderFlow

This sibling writes changes to the flow's basic metadata (display name, description) rather than its full definition.

Choose Fabric 233 when: only the flow's display name or description needs to change.
Choose this operation when: the flow's pipeline/mapping definition itself needs to be replaced.

### Fabric 234 — Items_GetDigitalTwinBuilderFlowDefinition

This sibling reads the current definition without changing it.

Choose Fabric 234 when: the current pipeline definition needs to be inspected or exported, with no change intended.
Choose this operation when: the pipeline definition needs to be overwritten with new content.
