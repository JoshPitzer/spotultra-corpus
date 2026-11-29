---
plane: Fabric
spotultra_id: "627"
operation_id: Items_UpdateSQLDatabasesDefinition
capability: sql/sql-database/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 627 — Items_UpdateSQLDatabasesDefinition

## 1. Deploying an updated schema to a database

A team made schema changes to a database project and needs to push those changes into the corresponding Fabric SQL database. Submitting an updated `dacpac` definition overrides the database's schema with the new one.

## 2. Redeploying a database's schema as part of a release pipeline

A release pipeline promotes database schema changes across environments. Calling update-definition with the release's definition payload applies the new schema to the target database as one step in that pipeline.

## 3. Refreshing an item's metadata alongside its schema

A team wants a database's Fabric display metadata to stay in sync with its `.platform` file whenever the schema is redeployed. Submitting the definition update with `updateMetadata=true` applies both the new schema and the refreshed metadata in the same call.
