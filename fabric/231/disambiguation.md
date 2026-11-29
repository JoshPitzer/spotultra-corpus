---
plane: Fabric
spotultra_id: "231"
operation_id: Items_DeleteDigitalTwinBuilderFlow
capability: ontologies/digital-twin-builder-flow/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 231 — Items_DeleteDigitalTwinBuilderFlow

## Commonly confused with

### Fabric 229 — Items_ListDigitalTwinBuilderFlows

This sibling lists the flows in a workspace rather than removing one.

Choose Fabric 229 when: the goal is to see what flows exist, perhaps to find the one to delete.
Choose this operation when: a specific, already-identified flow needs to be removed.

### Fabric 230 — Items_CreateDigitalTwinBuilderFlow

This sibling creates a new flow — the inverse of this delete.

Choose Fabric 230 when: a new flow needs to be brought into existence.
Choose this operation when: an existing flow needs to be permanently or soft-deleted.

### Fabric 232 — Items_GetDigitalTwinBuilderFlow

This sibling reads a flow's properties rather than removing it.

Choose Fabric 232 when: the flow's current properties need to be inspected.
Choose this operation when: the flow needs to be removed from the workspace.

### Fabric 233 — Items_UpdateDigitalTwinBuilderFlow

This sibling modifies a flow's display name or description in place rather than permanently removing it.

Choose Fabric 233 when: the flow should keep existing but with a different name or description.
Choose this operation when: the flow itself should no longer exist in the workspace.

### Fabric 234 — Items_GetDigitalTwinBuilderFlowDefinition

This sibling retrieves the definition payload of a flow rather than deleting the item.

Choose Fabric 234 when: the flow's internal pipeline logic needs to be read before deciding what to do with it.
Choose this operation when: the decision has already been made to remove the flow.

### Fabric 235 — Items_UpdateDigitalTwinBuilderFlowDefinition

This sibling replaces the definition payload of a flow rather than deleting the item.

Choose Fabric 235 when: the flow should be kept but its pipeline logic replaced.
Choose this operation when: the flow itself should be removed, not just its pipeline logic.
