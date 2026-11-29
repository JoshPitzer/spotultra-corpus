---
plane: Fabric
spotultra_id: "399"
operation_id: TableShortcuts_CreateShortcut
capability: kql/table-shortcuts/create
method: POST
path: /v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/shortcuts
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 399 — TableShortcuts_CreateShortcut

## 1. Unifying Lakehouse data into a KQL database

A team stores raw event data in a Lakehouse but wants to query it alongside their existing KQL database tables using KQL. Creating a OneLake-targeted table shortcut to the Lakehouse's tables makes that data queryable from the KQL database without copying it.

## 2. Connecting an external cloud data source

A data engineer needs a KQL database to read historical price data sitting in an Amazon S3 bucket, using a cloud connection already set up for that bucket. Creating a table shortcut with an Amazon S3 target and the connection ID exposes that S3 data as a table in the database.

## 3. Onboarding a new data source with query acceleration enabled

While bringing a new data source online, a platform team wants queries against it to run faster from the start. Creating the table shortcut with `enableQueryAcceleration` set to true turns on that performance feature as part of the same creation call.
