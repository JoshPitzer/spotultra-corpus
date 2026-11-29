---
plane: Fabric
spotultra_id: "235"
operation_id: Items_UpdateDigitalTwinBuilderFlowDefinition
capability: ontologies/digital-twin-builder-flow/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 235 — Items_UpdateDigitalTwinBuilderFlowDefinition

## Use this when

- I've edited a flow's mapping or contextualization pipeline and need to push the new configuration into the existing flow item.
- I want to redeploy a flow's definition that was authored or refined outside the workspace.
- I need to fix a broken flow by replacing its entire pipeline definition with a corrected one.
- I'm restoring a flow to a previously saved definition after an unwanted change.
- I want the flow's display name updated to match the metadata in a `.platform` file at the same time its definition is replaced.
- I'm promoting a tested flow definition from one workspace into an existing flow item in another.
