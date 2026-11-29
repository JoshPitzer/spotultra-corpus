---
plane: Fabric
spotultra_id: "234"
operation_id: Items_GetDigitalTwinBuilderFlowDefinition
capability: ontologies/digital-twin-builder-flow/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 234 — Items_GetDigitalTwinBuilderFlowDefinition

## Commonly confused with

### Fabric 229 — Items_ListDigitalTwinBuilderFlows

This sibling lists flows across a workspace rather than retrieving one flow's definition.

Choose Fabric 229 when: the goal is to find which flows exist, perhaps to identify which one's definition to retrieve.
Choose this operation when: a specific flow's ID is known and its full pipeline definition is needed.

### Fabric 230 — Items_CreateDigitalTwinBuilderFlow

This sibling creates a flow rather than reading an existing one's definition.

Choose Fabric 230 when: the flow doesn't exist yet and needs to be created, optionally with a definition supplied at creation.
Choose this operation when: the flow already exists and its current definition needs to be read.

### Fabric 231 — Items_DeleteDigitalTwinBuilderFlow

This sibling removes a flow rather than reading it.

Choose Fabric 231 when: the flow should be permanently or soft-deleted.
Choose this operation when: the flow's pipeline definition needs to be inspected, not removed.

### Fabric 232 — Items_GetDigitalTwinBuilderFlow

This sibling retrieves the flow's basic properties and metadata (display name, description, parent reference) rather than its full definition payload.

Choose Fabric 232 when: only the flow's name, description, or parent Digital Twin Builder reference is needed.
Choose this operation when: the flow's actual pipeline/mapping definition content is needed.

### Fabric 233 — Items_UpdateDigitalTwinBuilderFlow

This sibling writes changes to the flow's basic metadata (display name, description) rather than reading its definition.

Choose Fabric 233 when: the flow's display name or description needs to change.
Choose this operation when: the goal is to read the flow's pipeline definition, with no metadata change intended.

### Fabric 235 — Items_UpdateDigitalTwinBuilderFlowDefinition

This sibling writes a new definition to the flow rather than reading the current one.

Choose Fabric 235 when: the flow's pipeline definition needs to be replaced with new content.
Choose this operation when: the current definition needs to be read, not changed.
