---
plane: Fabric
spotultra_id: "439"
operation_id: Items_ListMirroredAzureDatabricksCatalogs
capability: mirroring/mirrored-azure-databricks-catalog/list
method: GET
path: /v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 439 — Items_ListMirroredAzureDatabricksCatalogs

## Use this when

- You want to see every Mirrored Azure Databricks Catalog item that exists in a specific Fabric workspace.
- You need to find a Mirrored Azure Databricks Catalog's ID by browsing the workspace's items rather than already knowing it.
- You're building a workspace inventory and need the current set of mirrored Azure Databricks catalogs, their Azure Databricks catalog names, and their mirror status.
- You want to check which mirrored Azure Databricks catalogs have automatic metadata sync enabled versus disabled, across a workspace.
- You want to check only the mirrored Azure Databricks catalogs in one particular folder of a workspace, without pulling in items from nested subfolders.
- You're paging through a large workspace's mirrored Azure Databricks catalogs using a continuation token to retrieve the full set.
- You're auditing which mirrored Azure Databricks catalogs in a workspace have successfully synced versus which have failed or not started.
