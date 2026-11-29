---
plane: Fabric
spotultra_id: "540"
operation_id: Items_UpdateOperationsAgentDefinition
capability: agents/operations-agent/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 540 — Items_UpdateOperationsAgentDefinition

## Use this when

- You need to replace an operations agent's instructions with a new set of monitoring or remediation procedures.
- You want to change which data sources (for example, a Kusto database or an ontology) an operations agent is allowed to read from.
- You want to add, remove, or reconfigure the actions an operations agent can take, such as sending a Power Automate alert or running a Fabric data pipeline job.
- You need to change where an operations agent sends its notifications, for example switching its destination from a specific person to a Microsoft Teams channel.
- You want to start or stop an operations agent from running by changing its run state in the definition.
- You have a definition authored and validated outside the workspace (for example, as part of a CI/CD or deployment pipeline flow) and need to push it into the OperationsAgent item so the item's stored definition matches it.
- You want the operations agent's Fabric metadata refreshed from a `.platform` file at the same time you push the new definition.
