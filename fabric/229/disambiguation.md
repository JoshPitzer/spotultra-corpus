---
plane: Fabric
spotultra_id: "229"
operation_id: Items_ListDigitalTwinBuilderFlows
capability: ontologies/digital-twin-builder-flow/list
method: GET
path: /v1/workspaces/{workspaceId}/digitalTwinBuilderFlows
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 229 — Items_ListDigitalTwinBuilderFlows

## Commonly confused with

### Fabric 230 — Items_CreateDigitalTwinBuilderFlow

This sibling creates a new Digital Twin Builder Flow item rather than listing the ones that already exist.

Choose Fabric 230 when: a new flow needs to be provisioned in the workspace.
Choose this operation when: the goal is only to see which flows already exist.

### Fabric 231 — Items_DeleteDigitalTwinBuilderFlow

This sibling permanently or soft-deletes one specific flow rather than enumerating flows.

Choose Fabric 231 when: a specific, already-identified flow needs to be removed.
Choose this operation when: the goal is to see what flows exist, not to remove any of them.

### Fabric 232 — Items_GetDigitalTwinBuilderFlow

This sibling retrieves the properties of one specific flow, identified by ID, rather than every flow in the workspace.

Choose Fabric 232 when: the flow's ID is already known and only that one flow's properties are needed.
Choose this operation when: the flow's ID is not yet known, or the full set of flows in the workspace needs to be seen.

### Fabric 233 — Items_UpdateDigitalTwinBuilderFlow

This sibling modifies a specific flow's display name or description rather than reading anything.

Choose Fabric 233 when: an existing flow's display name or description needs to change.
Choose this operation when: no change is being made — only the existing flows are being viewed.

### Fabric 234 — Items_GetDigitalTwinBuilderFlowDefinition

This sibling retrieves one flow's full internal pipeline definition (its mapping/contextualization payload), a much more detailed resource than the basic properties this listing returns.

Choose Fabric 234 when: the internal definition of one specific, already-identified flow is needed.
Choose this operation when: only the basic inventory of flows (name, ID, parent Digital Twin Builder reference) is needed.

### Fabric 235 — Items_UpdateDigitalTwinBuilderFlowDefinition

This sibling overwrites a specific flow's internal pipeline definition rather than reading a list of flows.

Choose Fabric 235 when: a flow's internal definition needs to be replaced.
Choose this operation when: the task is discovery — finding out which flows exist — not changing any of them.
