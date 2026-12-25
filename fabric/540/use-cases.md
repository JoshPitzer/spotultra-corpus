---
plane: Fabric
spotultra_id: "540"
operation_id: Items_UpdateOperationsAgentDefinition
capability: agents/operations-agent/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 540 — Items_UpdateOperationsAgentDefinition

## 1. Tightening an alerting agent's threshold

A team's operations agent currently alerts when query timeouts exceed a loose threshold, and they've decided the threshold is too permissive. They rewrite the agent's instructions to lower the threshold and describe the new condition more precisely, then push the revised definition to the OperationsAgent item so the running agent immediately follows the tighter rule.

## 2. Changing the data source

A team's operations agent must read another KQL database. They read the current definition with fabric/539, replace the data source in `configuration`, and send it back with the existing instructions and actions, because `configuration` is replaced as a whole. An agent takes only one data source: on creates (fabric/535), two were refused.

## 3. Promoting a CI/CD-authored definition into a workspace

A platform team authors and validates an operations agent's configuration — instructions, data sources, and actions — in source control as part of a deployment pipeline. When it's ready to release, they call this operation to overwrite the target workspace's OperationsAgent item with the new definition, optionally also refreshing the item's display metadata from an accompanying `.platform` file.
