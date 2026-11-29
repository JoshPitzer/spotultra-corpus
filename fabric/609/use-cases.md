---
plane: Fabric
spotultra_id: "609"
operation_id: Items_GetSparkJobDefinitionDefinition
capability: spark/spark-job-definition/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 609 — Items_GetSparkJobDefinitionDefinition

## 1. Backing up a spark job definition's content before a risky change

Before making a significant change to a spark job's code, a developer wants a copy of the current main script, libraries, and configuration exactly as they exist in the workspace. This operation retrieves the full definition payload so it can be saved as a backup.

## 2. Migrating a spark job definition to another workspace

A team needs to recreate a spark job definition in a new workspace with the exact same code and configuration as the original. Retrieving the original item's definition gives the file parts needed to create an equivalent item elsewhere.

## 3. Auditing what code a spark job definition actually runs

A reviewer needs to confirm exactly what main script and libraries a spark job definition executes, beyond what its display name or description suggest. This operation returns the actual file parts for inspection.
