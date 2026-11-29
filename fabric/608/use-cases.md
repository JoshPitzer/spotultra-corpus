---
plane: Fabric
spotultra_id: "608"
operation_id: Items_UpdateSparkJobDefinition
capability: spark/spark-job-definition/update
method: PATCH
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 608 — Items_UpdateSparkJobDefinition

## 1. Renaming a spark job definition after a project is renamed

A project the spark job definition supports gets renamed, and the team wants the item's display name to match the new project name so it's easy to find later. This operation updates just the `displayName` field.

## 2. Correcting an inaccurate description

A spark job definition's description no longer reflects what the job actually does after changes were made elsewhere. Updating the `description` field keeps the item's metadata accurate without touching the job's code or configuration.

## 3. Enforcing a workspace naming convention

A workspace administrator rolls out a naming convention for all spark job definitions (for example, a required prefix) and needs to rename each existing item to comply. This operation is called once per item to bring its display name into line.
