---
plane: Fabric
spotultra_id: "439"
operation_id: Items_ListMirroredAzureDatabricksCatalogs
capability: mirroring/mirrored-azure-databricks-catalog/list
method: GET
path: /v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 439 — Items_ListMirroredAzureDatabricksCatalogs

## 1. Building a workspace inventory of mirrored Azure Databricks catalogs

A data platform lead wants a current list of every Mirrored Azure Databricks Catalog item in a workspace, along with each one's Azure Databricks catalog name and mirror status, to keep an internal catalog inventory up to date. Listing the workspace's items in one call (paging as needed) supplies exactly that data.

## 2. Finding a mirrored catalog's ID before acting on it

A caller knows a Mirrored Azure Databricks Catalog item by its display name but needs its ID to call a get, update, delete, definition, or refresh operation against it. Listing the workspace's items and matching on `displayName` is the way to resolve that ID.

## 3. Checking sync health across mirrored catalogs

A workspace administrator wants to spot which mirrored Azure Databricks catalogs have a `mirrorStatus` of `NotMirrored` or a failed `syncDetails.status`, to follow up on catalogs whose metadata isn't syncing. Listing all items in the workspace and inspecting each one's sync details surfaces that at a glance.
