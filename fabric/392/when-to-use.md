---
plane: Fabric
spotultra_id: "392"
operation_id: Items_ListKQLDatabases
capability: kql/kql-database/list
method: GET
path: /v1/workspaces/{workspaceId}/kqlDatabases
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 392 — Items_ListKQLDatabases

## Use this when

- You want to see every KQL database that exists in a particular workspace.
- You need to check whether a KQL database with a certain name already exists in a workspace before creating one.
- You're building an inventory or catalog of the KQL databases available across a workspace.
- You want to find the workspace-unique ID of a KQL database by browsing the workspace's contents rather than already knowing the ID.
- You need the query service URI or ingestion service URI for every KQL database in a workspace at once.
- You want to list only the KQL databases in a specific folder of a workspace, rather than the whole workspace.
- You're paging through a workspace with many KQL databases and need to continue from where a previous listing left off.
