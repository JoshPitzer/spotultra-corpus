---
plane: Fabric
spotultra_id: "616"
operation_id: Items_CreateSQLDatabase
capability: sql/sql-database/create
method: POST
path: /v1/workspaces/{workspaceId}/sqlDatabases
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 616 — Items_CreateSQLDatabase

## 1. Standing up a new database for a project

A team is starting a new project and needs a fresh SQL database in their Fabric workspace. Submitting a create request with just a `displayName` (and optionally a description and folder) provisions a new, empty database, and the response (once provisioning completes) returns its connection string and server name so the team can start connecting to it.

## 2. Restoring a database to an earlier point in time

An application owner needs a copy of an existing database as it looked at a specific moment before a bad deployment. Using the `Restore` creation mode with a `sourceDatabaseReference` and a `restorePointInTime` creates a new database populated from that earlier state, without touching the original database.

## 3. Recovering a database that was deleted

A database was deleted and someone wants it back before its restore window closes. Using the `RestoreDeletedDatabase` creation mode with the deleted database's name and a restore point in time creates a new database recovered from that deleted one, where this recovery path is available.
