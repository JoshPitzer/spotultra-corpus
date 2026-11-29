---
plane: Fabric
spotultra_id: "395"
operation_id: Items_GetKQLDatabase
capability: kql/kql-database/get
method: GET
path: /v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 395 — Items_GetKQLDatabase

## 1. Looking up connection details for a known database

An application needs the query service URI and ingestion service URI for a specific KQL database it already knows the ID of, in order to connect to it. Getting that database by ID returns its `properties`, including both URIs, in a single call.

## 2. Confirming a database's current name and description

A person needs to double-check the current display name and description of a specific KQL database before referencing it elsewhere. Getting the database by ID returns its up-to-date `displayName` and `description`.

## 3. Verifying a database still exists before acting on it

An automated process is about to run an operation against a KQL database and wants to confirm it still exists and is accessible first. Getting the database by ID either returns its properties, confirming it's there, or an item-not-found error if it isn't.
