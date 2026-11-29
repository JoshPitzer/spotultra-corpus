---
plane: Fabric
spotultra_id: "609"
operation_id: Items_GetSparkJobDefinitionDefinition
capability: spark/spark-job-definition/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 609 — Items_GetSparkJobDefinitionDefinition

## Use this when

- You need the actual main script, library files, or configuration that make up a spark job definition, not just its display name or description.
- You're backing up a spark job definition's content before making changes elsewhere, or before migrating it to another workspace.
- You want to inspect a spark job definition's file parts to understand exactly what code it runs.
- You need the content in a specific format, either `SparkJobDefinitionV1` or `SparkJobDefinitionV2`, depending on whether Main/Libs file parts are required.
- You're comparing the content of two spark job definitions to see whether they run the same code.
- You want to retrieve a spark job definition's definition as a first step before updating it, so the update is based on the current content.
