---
plane: Fabric
spotultra_id: "188"
operation_id: Items_GetDataAgentDefinition
capability: agents/data-agent/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 188 — Items_GetDataAgentDefinition

## 1. Exporting a data agent's configuration for backup

Before a major change, a team wants a copy of exactly how a DataAgent is currently configured. They retrieve the DataAgent's public definition, capturing its full set of definition parts as a backup they can restore from if needed.

## 2. Reviewing how a data agent is set up

Someone inherits ownership of a DataAgent they didn't build and wants to understand exactly how it's configured — its data sources and example queries — beyond what the display name and description reveal. They retrieve its definition to see the underlying setup.

## 3. Preparing to copy a data agent's configuration to another item

A team wants to replicate one DataAgent's configuration onto another DataAgent. They first retrieve the source DataAgent's public definition so they have its exact configuration content to apply elsewhere.
