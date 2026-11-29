---
plane: Fabric
spotultra_id: "230"
operation_id: Items_CreateDigitalTwinBuilderFlow
capability: ontologies/digital-twin-builder-flow/create
method: POST
path: /v1/workspaces/{workspaceId}/digitalTwinBuilderFlows
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 230 — Items_CreateDigitalTwinBuilderFlow

## Commonly confused with

### Fabric 229 — Items_ListDigitalTwinBuilderFlows

This sibling lists the flows that already exist in a workspace rather than creating a new one.

Choose Fabric 229 when: the goal is to see what flows already exist, perhaps before deciding to create one.
Choose this operation when: a brand-new flow item needs to be provisioned.

### Fabric 231 — Items_DeleteDigitalTwinBuilderFlow

This sibling permanently or soft-deletes an existing flow — the inverse of creation.

Choose Fabric 231 when: an existing flow needs to be removed.
Choose this operation when: a new flow needs to come into existence.

### Fabric 232 — Items_GetDigitalTwinBuilderFlow

This sibling retrieves the properties of an existing flow rather than creating one.

Choose Fabric 232 when: a flow already exists and its current properties need to be read.
Choose this operation when: the flow does not yet exist and needs to be created.

### Fabric 233 — Items_UpdateDigitalTwinBuilderFlow

This sibling changes the display name or description of an EXISTING flow rather than provisioning a NEW one.

Choose Fabric 233 when: a flow that already exists needs its display name or description changed.
Choose this operation when: no flow with the desired properties exists yet.

### Fabric 234 — Items_GetDigitalTwinBuilderFlowDefinition

This sibling retrieves an existing flow's definition rather than creating a new flow.

Choose Fabric 234 when: the internal definition of a flow that already exists needs to be read.
Choose this operation when: the flow itself doesn't exist yet.

### Fabric 235 — Items_UpdateDigitalTwinBuilderFlowDefinition

This sibling replaces an existing flow's definition rather than creating a new item.

Choose Fabric 235 when: the pipeline logic of an already-created flow needs to be replaced.
Choose this operation when: the flow doesn't exist yet and needs to be created, optionally with a definition supplied at creation time.
