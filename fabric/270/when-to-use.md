---
plane: Fabric
spotultra_id: "270"
operation_id: Items_UpdateEnvironmentDefinition
capability: spark/environment/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 270 — Items_UpdateEnvironmentDefinition

## Use this when

- You need to replace an environment's Spark libraries or settings with a new configuration.
- You're restoring an environment's definition from a backup or from another workspace.
- You want to stage a new custom library file (.jar, .py, .whl, .tar.gz) as part of an environment's definition.
- You need to overwrite an environment's staged definition programmatically as part of an infrastructure-as-code deployment.
- You want the environment's item metadata refreshed from the `.platform` file included in the new definition.
- You're updating the definition of an environment ahead of publishing it live.
