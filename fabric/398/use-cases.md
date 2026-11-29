---
plane: Fabric
spotultra_id: "398"
operation_id: TableShortcuts_ListShortcuts
capability: kql/table-shortcuts/list
method: GET
path: /v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/shortcuts
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 398 — TableShortcuts_ListShortcuts

## 1. Auditing what a KQL database reads from before making changes

Before modifying or decommissioning a data source, a data engineer wants to know every shortcut on a KQL database and where each one points, so nothing gets broken. Listing the database's table shortcuts shows every configured target — OneLake items, S3 buckets, ADLS Gen2 containers, and more — in one call.

## 2. Confirming a newly created shortcut is in place

After creating a table shortcut to a new data source, an engineer wants to verify it actually registered correctly and see its exact stored properties alongside the database's other shortcuts. Listing all shortcuts on the database surfaces the new entry along with its target and query-acceleration setting.

## 3. Building an inventory of external data dependencies

A platform team wants a periodic report of every external or cross-item data source a given KQL database depends on via shortcuts, to track data lineage and flag when query acceleration is or isn't enabled. Paging through this operation's results for the database supplies that full shortcut inventory.
