---
plane: Fabric
spotultra_id: "235"
operation_id: Items_UpdateDigitalTwinBuilderFlowDefinition
capability: ontologies/digital-twin-builder-flow/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 235 — Items_UpdateDigitalTwinBuilderFlowDefinition

## 1. Deploying a corrected pipeline after fixing a mapping error

An engineer discovers a bug in a flow's mapping configuration, fixes the definition outside the workspace, and needs the running flow item to pick up the corrected logic. They submit the corrected `definition` to overwrite the flow's existing pipeline.

## 2. Restoring a flow after an unwanted change

A flow's pipeline was recently modified and the change caused problems. Using a definition captured earlier (for example, from a prior get-definition call), the caller replaces the flow's current definition with the earlier, known-good one.

## 3. Promoting a tested flow definition into an existing item

A definition that was validated in a development workspace is ready to move into the corresponding flow item in a target workspace. The caller submits the validated `definition`, optionally with `updateMetadata=true` so the flow's display name also picks up any metadata carried in the definition's `.platform` file.
