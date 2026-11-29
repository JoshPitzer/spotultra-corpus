---
plane: Fabric
spotultra_id: "657"
operation_id: Items_ListWarehouses
capability: warehouse/warehouse/list
method: GET
path: /v1/workspaces/{workspaceId}/warehouses
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 657 — Items_ListWarehouses

## Operation

GET `/v1/workspaces/{workspaceId}/warehouses` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the list of warehouse items that exist in a specified Microsoft Fabric workspace. A warehouse in Fabric is a SQL-based data warehousing item, and this call enumerates the warehouses that have been created inside one workspace rather than any other item type.

By default the listing is recursive: it includes warehouses located directly in the workspace as well as warehouses nested inside folders within that workspace. The caller can narrow this with the `recursive` parameter (set to false to see only items directly in a folder, not nested folders) and the `rootFolderId` parameter, which scopes the listing to a specific folder instead of the whole workspace.

Because a workspace can contain many warehouses, the API supports pagination: results can span multiple pages, and a `continuationToken` is used to fetch subsequent pages when more warehouses remain.

## What it returns or changes

The response is a `Warehouses` object containing a `value` array of warehouse entries. Each entry includes the warehouse's `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, any applied `tags`, and a `properties` object with `connectionString`, `createdDate`, `lastUpdatedTime`, and `collationType`. If more results remain, the response also includes `continuationToken` and `continuationUri` for retrieving the next page.

Notable optional parameters: `recursive` controls whether nested folders are included, `rootFolderId` restricts the listing to a specific folder, and `continuationToken` retrieves the next page of a previously started listing. This operation makes no changes to tenant or workspace state — it is a read-only listing.

## Who can call it and at what scope

Results are scoped to the single workspace identified by `workspaceId`; the caller only sees warehouses in that workspace, not warehouses tenant-wide. The caller must hold at least the viewer workspace role for that workspace. It requires the delegated scope Workspace.Read.All or Workspace.ReadWrite.All. Both user identities and service principal / managed identity callers are supported.

## Limitations

The API supports pagination via `continuationToken` for large result sets. The service enforces a rate limit; when exceeded, it returns a 429 response with a `Retry-After` header indicating how many seconds to wait before retrying. No preview/beta flag or plan restriction is stated for this operation.
