---
plane: Fabric
spotultra_id: "645"
operation_id: Items_ListVariableLibraries
capability: variable-libraries/variable-library/list
method: GET
path: /v1/workspaces/{workspaceId}/variableLibraries
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 645 — Items_ListVariableLibraries

## Operation

GET `/v1/workspaces/{workspaceId}/variableLibraries` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the list of variable library items that exist in a given Fabric workspace. Variable libraries hold reusable variables and their value sets, and this call surfaces which ones exist without retrieving any single library's variable content.

By default, the listing is recursive: it includes variable libraries located in the workspace's root as well as any in nested folders. The caller can narrow this to a single folder, or scope the listing to a specific folder tree using the `rootFolderId` parameter. Because a workspace can contain many items, the response is paginated: when more results are available, the response includes a continuation token or URI that the caller uses to retrieve the next page.

## What it returns or changes

The response is a list of variable library objects, each carrying item-level fields such as `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, applied `tags`, `defaultIdentity`, and `sensitivityLabel`, plus a `properties` block with `activeValueSetName` — the name of the value set currently active for that library. When the result set spans multiple pages, the response also carries `continuationToken` and `continuationUri` fields for fetching subsequent pages.

Notable optional parameters: `recursive` (boolean, default true) controls whether nested folders are included; `rootFolderId` (uuid) restricts the listing to a specific folder instead of the whole workspace; `continuationToken` (string) is supplied on follow-up calls to page through results.

## Who can call it and at what scope

Results are scoped to the single workspace identified by `workspaceId` — this call lists only that workspace's variable libraries, not libraries across the tenant. The caller must hold a viewer role on that workspace. The required delegated scope is `Workspace.Read.All` or `Workspace.ReadWrite.All`. This API supports both User identities and Service principal / Managed identities.

## Limitations

The service enforces a rate limit; when exceeded, the API returns 429 with a `Retry-After` header indicating how long to wait before retrying. Results are paginated, so a full inventory of a workspace's variable libraries may require following the continuation token across multiple requests. A common error code, `InvalidItemType`, is returned for invalid item type conditions.
