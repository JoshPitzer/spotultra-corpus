---
plane: Fabric
spotultra_id: "393"
operation_id: Items_CreateKQLDatabase
capability: kql/kql-database/create
method: POST
path: /v1/workspaces/{workspaceId}/kqlDatabases
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 393 — Items_CreateKQLDatabase

## 1. Standing up a new telemetry store

A team needs a new place to ingest and query application logs in Fabric. Creating a ReadWrite KQL database tied to their workspace's eventhouse gives them a database with its own query and ingestion service URIs, ready to receive data.

## 2. Provisioning a database with a predefined schema

An engineer wants a new KQL database that already has its tables and functions defined, instead of creating an empty database and running setup scripts afterward. Supplying a `definition` with the database properties and KQL schema script at creation time produces the database pre-configured.

## 3. Mirroring an external Azure Data Explorer database

An analyst wants to query data that lives in an existing Azure Data Explorer cluster without copying it into Fabric. Creating a Shortcut KQL database pointed at the source cluster URI and database name gives read-only access to that source data from within the workspace.
