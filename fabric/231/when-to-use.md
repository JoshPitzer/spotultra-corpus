---
plane: Fabric
spotultra_id: "231"
operation_id: Items_DeleteDigitalTwinBuilderFlow
capability: ontologies/digital-twin-builder-flow/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 231 — Items_DeleteDigitalTwinBuilderFlow

## Use this when

- I no longer need a Digital Twin Builder Flow and want it removed from the workspace, but want it recoverable if I'm wrong.
- I need to permanently delete a flow that should never be recoverable, using a hard delete.
- I'm cleaning up duplicate or unused flows left over from earlier scheduling experiments.
- A scheduled operation has been retired and its associated flow item is no longer needed.
- I'm decommissioning a Digital Twin Builder item and want to remove the flow items tied to it first.
- I want to free up the display name used by an old flow so it can be reused by a new one.
