---
plane: Fabric
spotultra_id: "535"
operation_id: Items_CreateOperationsAgent
capability: agents/operations-agent/create
method: POST
path: /v1/workspaces/{workspaceId}/operationsAgents
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 535 — Items_CreateOperationsAgent

## Use this when

- You want to set up a new monitoring agent in a Fabric workspace that watches conditions and automatically notifies someone or runs a remediation job.
- You need to add an OperationsAgent item to a workspace, either empty for later configuration or fully configured with instructions, data sources, and actions in one call.
- You want the new agent placed in a specific folder within the workspace rather than at the workspace root.
- You want the new item to carry a description and a sensitivity label from the moment it's created.
- You're standing up an automated response to an operational condition — for instance, an agent that alerts a Teams channel or a person when a database stops receiving data or query timeouts spike.
- You're provisioning an OperationsAgent as part of setting up a new workspace or environment and want to track when the provisioning finishes if it doesn't complete immediately.
