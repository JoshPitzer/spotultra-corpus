---
plane: Fabric
spotultra_id: "608"
operation_id: Items_UpdateSparkJobDefinition
capability: spark/spark-job-definition/update
method: PATCH
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 608 — Items_UpdateSparkJobDefinition

## Use this when

- You need to rename an existing spark job definition to a clearer or more accurate display name.
- You want to update or correct the description on a spark job definition without touching its underlying job content.
- A naming convention change means several existing spark job definitions need their display names brought into line.
- You want to change only the display name, or only the description, of an item, leaving everything else about it exactly as it was.
- You're cleaning up metadata on spark job definitions as part of a workspace governance or documentation pass.
