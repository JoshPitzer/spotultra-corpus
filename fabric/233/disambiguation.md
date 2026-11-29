---
plane: Fabric
spotultra_id: "233"
operation_id: Items_UpdateDigitalTwinBuilderFlow
capability: ontologies/digital-twin-builder-flow/update
method: PATCH
path: /v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 233 — Items_UpdateDigitalTwinBuilderFlow

## Commonly confused with

### Fabric 229 — Items_ListDigitalTwinBuilderFlows

This sibling lists flows rather than updating one.

Choose Fabric 229 when: the goal is to find or enumerate flows, perhaps before deciding which one to update.
Choose this operation when: a specific, already-identified flow's display name or description needs to change.

### Fabric 230 — Items_CreateDigitalTwinBuilderFlow

This sibling creates a NEW flow rather than modifying an EXISTING one.

Choose Fabric 230 when: no suitable flow exists yet and one needs to be created.
Choose this operation when: the flow already exists and only its display name or description needs to change.

### Fabric 231 — Items_DeleteDigitalTwinBuilderFlow

This sibling removes a flow rather than modifying it.

Choose Fabric 231 when: the flow should no longer exist in the workspace.
Choose this operation when: the flow should keep existing, just with a different name or description.

### Fabric 232 — Items_GetDigitalTwinBuilderFlow

This sibling reads a flow's properties rather than changing them.

Choose Fabric 232 when: only the current display name or description needs to be viewed, with no change intended.
Choose this operation when: the display name or description needs to actually change.

### Fabric 234 — Items_GetDigitalTwinBuilderFlowDefinition

This sibling retrieves the flow's internal pipeline definition payload rather than updating its basic display name or description. The update request schema for this operation exposes only `displayName` and `description` — it has no field for the flow's definition, which is a separate resource covered by this sibling and the next.

Choose Fabric 234 when: the flow's internal mapping/contextualization definition needs to be read.
Choose this operation when: only the flow's display name or description needs to change.

### Fabric 235 — Items_UpdateDigitalTwinBuilderFlowDefinition

This sibling replaces the flow's internal pipeline definition payload rather than its basic metadata.

Choose Fabric 235 when: the flow's mapping/contextualization pipeline logic itself needs to be replaced.
Choose this operation when: only the flow's display name or description needs to change, leaving its pipeline logic untouched.
