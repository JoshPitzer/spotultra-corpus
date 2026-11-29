---
plane: Fabric
spotultra_id: "184"
operation_id: Items_CreateDataAgent
capability: agents/data-agent/create
method: POST
path: /v1/workspaces/{workspaceId}/dataAgents
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 184 — Items_CreateDataAgent

## 1. Standing up a new conversational data agent for a workspace

A workspace owner wants users to be able to ask questions about their data in plain language. They create a new DataAgent with a display name and description so it appears in the workspace ready to be configured.

## 2. Provisioning a data agent pre-loaded with its configuration

A team has already worked out a DataAgent's data source connection and example queries offline and wants the item created already carrying that setup. They create the DataAgent and supply its public definition parts in the same request, so it doesn't need a separate configuration step afterward.

## 3. Creating a data agent that carries a sensitivity label from day one

An organization requires certain Fabric items to always carry a sensitivity label. When creating a new DataAgent, they set the sensitivity label settings on the create request so the label is attached immediately, with the creation failing if the label can't be applied.
