---
plane: Fabric
spotultra_id: "628"
operation_id: Items_ListSQLEndpoints
capability: sql/sql-endpoint/list
method: GET
path: /v1/workspaces/{workspaceId}/sqlEndpoints
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 628 — Items_ListSQLEndpoints

## 1. Building an inventory of SQL endpoints in a workspace

A data platform administrator wants a complete list of every SQL endpoint that exists in a workspace, to understand what SQL-queryable surfaces are already exposed over the workspace's lakehouses and warehouses. This operation returns each endpoint's ID, display name, and description.

## 2. Locating a SQL endpoint's ID before requesting its connection string

A developer knows a SQL endpoint's display name but not its ID, and needs the ID to request the connection string for a BI tool. Listing the workspace's SQL endpoints lets the developer find the matching item and its ID.

## 3. Paging through a workspace with many SQL endpoints

An automation script needs to process every SQL endpoint in a large workspace, but the results don't fit in a single page. The script pages through this operation's results using the continuation token until all endpoints have been processed.
