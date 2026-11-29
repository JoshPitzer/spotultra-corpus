---
plane: Fabric
spotultra_id: "232"
operation_id: Items_GetDigitalTwinBuilderFlow
capability: ontologies/digital-twin-builder-flow/get
method: GET
path: /v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 232 — Items_GetDigitalTwinBuilderFlow

## Commonly confused with

### Fabric 229 — Items_ListDigitalTwinBuilderFlows

This sibling lists ALL flows in a workspace rather than retrieving ONE flow whose ID is already known.

Choose Fabric 229 when: the flow's ID isn't known yet, or every flow in the workspace needs to be seen.
Choose this operation when: the ID is already known and only that one flow's properties are needed.

### Fabric 230 — Items_CreateDigitalTwinBuilderFlow

This sibling creates a new flow rather than reading the properties of an existing one.

Choose Fabric 230 when: the flow doesn't exist yet and needs to be created.
Choose this operation when: the flow already exists and its current properties are needed.

### Fabric 231 — Items_DeleteDigitalTwinBuilderFlow

This sibling removes a flow rather than reading it.

Choose Fabric 231 when: the flow should be removed from the workspace.
Choose this operation when: the flow's current state just needs to be inspected, with no change intended.

### Fabric 233 — Items_UpdateDigitalTwinBuilderFlow

This sibling changes a flow's display name or description rather than only reading them.

Choose Fabric 233 when: the flow's display name or description needs to change.
Choose this operation when: only viewing the current values is needed, with no change.

### Fabric 234 — Items_GetDigitalTwinBuilderFlowDefinition

This sibling retrieves the flow's DEFINITION payload specifically — a different, more detailed resource (the pipeline logic) than this operation's basic item properties.

Choose Fabric 234 when: the flow's internal pipeline/mapping definition needs to be inspected.
Choose this operation when: only the basic item metadata (name, description, parent reference) is needed.

### Fabric 235 — Items_UpdateDigitalTwinBuilderFlowDefinition

This sibling writes changes to the flow's definition rather than reading its basic properties.

Choose Fabric 235 when: the flow's pipeline logic needs to be replaced.
Choose this operation when: nothing is being changed — only the flow's current basic properties are being read.
