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

## 2. Redirecting agent notifications to a Teams channel

An operations agent currently emails a single on-call person when it detects a problem, but the team wants alerts visible to everyone on the channel instead. They update the agent's definition so its `messageDestination` points at the team's Teams channel instead of an individual recipient, replacing the whole definition with the new destination configured.

## 3. Promoting a CI/CD-authored definition into a workspace

A platform team authors and validates an operations agent's configuration — instructions, data sources, and actions — in source control as part of a deployment pipeline. When it's ready to release, they call this operation to overwrite the target workspace's OperationsAgent item with the new definition, optionally also refreshing the item's display metadata from an accompanying `.platform` file.
