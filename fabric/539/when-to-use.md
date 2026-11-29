---
plane: Fabric
spotultra_id: "539"
operation_id: Items_GetOperationsAgentDefinition
capability: agents/operations-agent/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 539 — Items_GetOperationsAgentDefinition

## Use this when

- You want to see the actual configuration content of an OperationsAgent, not just its name and workspace properties.
- You need to export an OperationsAgent's definition so it can be checked into source control or moved into a CI/CD pipeline.
- You're preparing to copy an OperationsAgent's setup into another workspace and need its full definition as the starting point.
- You want to inspect the underlying JSON that drives a specific OperationsAgent to understand exactly how it's built.
- You need to confirm what a "V1"-format OperationsAgent definition currently looks like before making a change elsewhere.
- You're building a backup or archive of an OperationsAgent's configuration content.
