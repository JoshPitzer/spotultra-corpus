---
plane: Fabric
spotultra_id: "614"
operation_id: Items_UpdateSparkJobDefinitionDefinition
capability: spark/spark-job-definition/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 614 — Items_UpdateSparkJobDefinitionDefinition

## 1. Deploying a new version of a Spark job's code

A CI/CD pipeline has built a new version of a Spark job's main script and libraries and needs to push that new content into the existing spark job definition item, so the same item ID keeps being used for scheduling and running the job. This operation replaces the item's file parts with the new build.

## 2. Fixing a bug in a spark job definition's script

A developer finds a bug in the main script of a spark job definition and needs to publish a corrected version without recreating the item or losing its ID, tags, or history. This operation overwrites just the definition content with the fixed script.

## 3. Migrating a spark job definition's content from V1 to V2 format

A team wants to take advantage of Main/Libs file parts, which requires moving an existing spark job definition from `SparkJobDefinitionV1` to `SparkJobDefinitionV2` format. This operation replaces the definition with a new payload in the V2 format while keeping the same item.
