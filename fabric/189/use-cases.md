---
plane: Fabric
spotultra_id: "189"
operation_id: Items_UpdateDataAgentDefinition
capability: agents/data-agent/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 189 — Items_UpdateDataAgentDefinition

## 1. Publishing a reworked data agent configuration

A team has redesigned how a DataAgent connects to its data sources and answers questions, and tested the new configuration offline. They push the new definition to the live DataAgent, replacing its previous configuration in one call.

## 2. Restoring a data agent's configuration from a backup

After a change to a DataAgent's configuration causes problems, someone wants to roll it back to a previously saved definition. They submit the earlier saved definition as the new definition, restoring the DataAgent to its prior configuration.

## 3. Refreshing a data agent's metadata alongside its configuration

While updating a DataAgent's definition, a team also wants its item metadata brought in line with the `.platform` file included in the new definition parts. They submit the update with the metadata-refresh option enabled so both the configuration and the metadata are updated together.
