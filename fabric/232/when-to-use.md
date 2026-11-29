---
plane: Fabric
spotultra_id: "232"
operation_id: Items_GetDigitalTwinBuilderFlow
capability: ontologies/digital-twin-builder-flow/get
method: GET
path: /v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 232 — Items_GetDigitalTwinBuilderFlow

## Use this when

- I already have a flow's ID and want to confirm its current display name and description.
- I want to check which Digital Twin Builder item a specific flow is associated with.
- I need to verify a flow's sensitivity label before deciding whether to proceed with a change.
- I want to double-check that a specific flow still exists before referencing it in another call.
- I'm troubleshooting a specific flow and need to see its basic item properties first.
- I want the current state of one known flow, without pulling every flow in the workspace.
