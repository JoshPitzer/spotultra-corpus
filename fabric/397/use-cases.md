---
plane: Fabric
spotultra_id: "397"
operation_id: Items_GetKQLDatabaseDefinition
capability: kql/kql-database/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 397 — Items_GetKQLDatabaseDefinition

## 1. Exporting a database's schema for source control

A developer wants to check a KQL database's table and function definitions into a source repository alongside application code. Getting the database's definition returns its parts — including the KQL script defining its schema — as base64-encoded content that can be decoded and stored.

## 2. Reviewing a database before making changes

Before modifying a KQL database, someone wants to see exactly what tables, functions, and settings it currently contains. Getting the database's definition provides the current complete definition to review.

## 3. Preparing a database migration

A team needs to recreate a KQL database's structure in another workspace. Getting the source database's definition captures its full set of parts, ready to be supplied when creating or updating the destination database.
