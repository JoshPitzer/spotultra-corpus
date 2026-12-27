---
plane: Fabric
spotultra_id: "402"
operation_id: Items_UpdateKQLDatabaseDefinition
capability: kql/kql-database/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 402 — Items_UpdateKQLDatabaseDefinition

## 1. Deploying schema changes from source control

A team keeps their KQL database's table and function definitions in a repository and wants to push the latest version out to the live database. Updating the database's definition applies the new definitions. Objects removed from the repository must be dropped separately.

## 2. Redeploying a database structure through a pipeline

A CI/CD pipeline rebuilds and validates a KQL database's schema and needs to apply it to the Fabric workspace as part of a release. Updating the database's definition programmatically applies the pipeline's output to the target database.

## 3. Completing a workspace-to-workspace migration

Having captured a source database's definition, a team wants to apply that same structure to a newly created database in a different workspace. Updating the destination database's definition with the captured parts finishes the migration.
