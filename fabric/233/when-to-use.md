---
plane: Fabric
spotultra_id: "233"
operation_id: Items_UpdateDigitalTwinBuilderFlow
capability: ontologies/digital-twin-builder-flow/update
method: PATCH
path: /v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 233 — Items_UpdateDigitalTwinBuilderFlow

## Use this when

- I want to rename a Digital Twin Builder Flow to something clearer without touching its pipeline logic.
- I need to add or fix the description on a flow so its purpose is documented for teammates.
- A flow was named automatically and I want to give it a more meaningful display name.
- I want to update a flow's description after its role in a scheduling setup has changed.
- I need to correct a typo in a flow's display name or description.
- I want to standardize naming across several existing flows without recreating them or touching their definitions.
