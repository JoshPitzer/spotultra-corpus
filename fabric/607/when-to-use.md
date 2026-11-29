---
plane: Fabric
spotultra_id: "607"
operation_id: Items_GetSparkJobDefinition
capability: spark/spark-job-definition/get
method: GET
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 607 — Items_GetSparkJobDefinition

## Use this when

- You already know a spark job definition's ID and need its current display name, description, or OneLake root path.
- You want to confirm a specific spark job definition still exists in a workspace before acting on it further.
- You need to check a spark job definition's sensitivity label, tags, or default identity without pulling its full definition content.
- You're refreshing cached metadata about a single spark job definition after expecting it may have changed.
- You need the workspace ID or folder ID associated with one particular spark job definition item.
- An automation step needs to verify one item's properties before proceeding, rather than scanning the whole workspace.
