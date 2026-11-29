---
plane: Fabric
spotultra_id: "591"
operation_id: Items_GetSnowflakeDatabase
capability: databases/snowflake-database/get
method: GET
path: /v1/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 591 — Items_GetSnowflakeDatabase

## 1. Checking connection status before running a query

A data analyst wants to confirm that a specific Snowflake Database item's SQL endpoint is fully provisioned before running any queries against it. Getting the item by its ID shows the SQL endpoint's provisioning status and connection string.

## 2. Confirming what Snowflake source an item points to

A workspace member needs to verify which Snowflake database name and connection a particular Fabric item is backed by before trusting the data in it. Retrieving the item's properties by ID shows the Snowflake database name, connection ID, and default schema.

## 3. Reading an item's metadata before editing it

An administrator is about to update a Snowflake Database item's display name and wants to see its current description and sensitivity label first. Getting the item by ID returns its full current metadata for review.
