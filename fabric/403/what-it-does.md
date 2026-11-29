---
plane: Fabric
spotultra_id: "403"
operation_id: Items_ListKQLQuerysets
capability: kql/kql-queryset/list
method: GET
path: /v1/workspaces/{workspaceId}/kqlQuerysets
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 403 — Items_ListKQLQuerysets

## Operation

GET `/v1/workspaces/{workspaceId}/kqlQuerysets` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the list of KQL querysets held in a specified Fabric workspace. A KQL queryset is a Fabric item that stores one or more saved KQL (Kusto Query Language) queries, typically used to explore data in a KQL database or Eventhouse.

By default the listing covers the whole workspace, including items in nested folders. The optional `rootFolderId` parameter narrows the listing to a specific folder subtree instead of the workspace root, and the optional `recursive` parameter controls whether nested folders under that root are included (true, the default) or excluded (false, folder-only). Because a workspace can hold many KQL querysets, the operation supports pagination.

## What it returns or changes

Each returned KQL queryset entry includes its id, display name, description, item type, workspace id, folder id, any applied tags, its default identity, and a sensitivity label when one has been applied. When more results remain than fit in a single response, the response also carries a `continuationToken` and `continuationUri` for retrieving the next page. The `rootFolderId` parameter changes which folder subtree is searched; the `recursive` parameter changes whether nested folders within that subtree are included.

## Who can call it and at what scope

Results are scoped to the single workspace named in the request, not tenant-wide: only the KQL querysets in that workspace are returned. The caller must hold at least the viewer workspace role on that workspace. The caller needs the delegated scope Workspace.Read.All or Workspace.ReadWrite.All. Supported identities are a user, a service principal, or a managed identity.

## Limitations

The operation is subject to Fabric's service rate limit; when exceeded, a 429 response is returned with a `Retry-After` header indicating how many seconds to wait before retrying. Large result sets are paginated via `continuationToken`/`continuationUri`. The documented error code `InvalidItemType` (invalid item type) is one of the common error codes returned outside the success and rate-limit cases.
