---
plane: Fabric
spotultra_id: "392"
operation_id: Items_ListKQLDatabases
capability: kql/kql-database/list
method: GET
path: /v1/workspaces/{workspaceId}/kqlDatabases
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 392 — Items_ListKQLDatabases

## 1. Auditing a workspace's KQL databases

A workspace viewer wants to know every KQL database that lives in a given workspace before deciding where to route new telemetry. Listing the workspace's KQL databases surfaces each one's display name, description, and database type in a single pass, without needing to already know any of their IDs.

## 2. Avoiding duplicate database names

Before creating a new KQL database, someone wants to confirm no database with that name already exists in the target workspace. Listing the workspace's KQL databases and checking the returned display names answers this without a trial-and-error create attempt.

## 3. Collecting connection endpoints across a workspace

A person building a monitoring dashboard needs the query service URI and ingestion service URI for every KQL database in a workspace. Listing the workspace's KQL databases returns those URIs for all databases in the workspace's `properties`, in one request (or a few paginated ones for large workspaces).
