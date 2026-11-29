---
plane: Fabric
spotultra_id: "247"
operation_id: Items_UpdateEnvironment
capability: spark/environment/update
method: PATCH
path: /v1/workspaces/{workspaceId}/environments/{environmentId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 247 — Items_UpdateEnvironment

## Use this when

- You need to rename an existing environment.
- You want to update or correct an environment's description.
- You're standardizing environment naming across a workspace and need to relabel several environments.
- You need to change how an environment is described for other users, without touching its libraries or Spark settings.
- A governance process requires updating environment descriptions to reflect ownership or purpose.
