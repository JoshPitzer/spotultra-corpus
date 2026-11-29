---
plane: Fabric
spotultra_id: "234"
operation_id: Items_GetDigitalTwinBuilderFlowDefinition
capability: ontologies/digital-twin-builder-flow/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 234 — Items_GetDigitalTwinBuilderFlowDefinition

## Use this when

- I need to see the actual pipeline logic behind a flow's mapping or contextualization operations, not just its name and description.
- I want to export a flow's definition so it can be reviewed, versioned, or copied into another workspace.
- I'm troubleshooting a flow's behavior and need to inspect exactly what it's configured to do.
- I want to back up a flow's definition before making changes to it.
- I need the current definition of a flow as the starting point for an update, so I can modify it before writing it back.
- I'm auditing a flow's configuration to confirm it matches what's expected for a given mapping or relationship operation.
