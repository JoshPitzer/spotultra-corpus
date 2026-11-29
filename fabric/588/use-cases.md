---
plane: Fabric
spotultra_id: "588"
operation_id: Items_ListSnowflakeDatabases
capability: databases/snowflake-database/list
method: GET
path: /v1/workspaces/{workspaceId}/snowflakeDatabases
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 588 — Items_ListSnowflakeDatabases

## 1. Auditing what Snowflake data is mirrored into a workspace

A data platform owner wants to know which Snowflake Database items already exist in a workspace before deciding whether more Snowflake data needs to be brought in. Listing the workspace's Snowflake Database items shows every database that's already been connected, along with its display name and Snowflake database name, so nothing gets duplicated.

## 2. Finding an item's ID before making a change

An analyst knows a Snowflake Database item exists in a workspace but doesn't have its ID handy — they only remember its display name. Listing the items in the workspace surfaces every item's ID alongside its display name, letting them pick out the right one.

## 3. Building a workspace-wide inventory report

An administrator is compiling a report of all data items in a workspace's folder structure. Listing the Snowflake Database items, optionally scoped to a specific folder and its nested folders, gives them the full set of items and their properties to include in the report, paging through with the continuation token if the workspace holds a large number of items.
