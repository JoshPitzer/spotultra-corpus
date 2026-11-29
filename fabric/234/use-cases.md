---
plane: Fabric
spotultra_id: "234"
operation_id: Items_GetDigitalTwinBuilderFlowDefinition
capability: ontologies/digital-twin-builder-flow/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 234 — Items_GetDigitalTwinBuilderFlowDefinition

## 1. Exporting a flow's pipeline for reuse elsewhere

A team wants to replicate a working mapping flow's configuration in another workspace. Retrieving the flow's definition gives them the exact `parts` payload they can later use to create or update a flow elsewhere with the same pipeline logic.

## 2. Reviewing what a flow actually does before changing it

Before editing a flow, an engineer wants to understand exactly what its current pipeline configuration is, rather than guessing from its name and description. Retrieving the definition returns the full structured content the flow executes.

## 3. Taking a backup of a flow's configuration before an update

A caller is about to overwrite a flow's definition and wants a safety copy of the current one first, in case the change needs to be reverted. Retrieving the flow's definition captures its current `parts` payload before the update proceeds.
