---
plane: Fabric
spotultra_id: "614"
operation_id: Items_UpdateSparkJobDefinitionDefinition
capability: spark/spark-job-definition/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 614 — Items_UpdateSparkJobDefinitionDefinition

## Use this when

- You need to replace a spark job definition's main script, libraries, or configuration with a new version, keeping the same item.
- You're publishing an updated version of a Spark job's code to an existing spark job definition rather than creating a new item.
- You want the item's metadata refreshed from a `.platform` file bundled in the new definition, using the `updateMetadata` option.
- You're deploying a spark job definition's content from source control or a build pipeline into an existing Fabric item.
- You need to switch a spark job definition between `SparkJobDefinitionV1` and `SparkJobDefinitionV2` format, including or removing Main/Libs file parts as needed.
- You want to overwrite a spark job definition's file parts without disturbing its sensitivity label.
