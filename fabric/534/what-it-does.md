---
plane: Fabric
spotultra_id: "534"
operation_id: Items_ListOperationsAgents
capability: agents/operations-agent/list
method: GET
path: /v1/workspaces/{workspaceId}/operationsAgents
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 534 — Items_ListOperationsAgents

## Operation

GET `/v1/workspaces/{workspaceId}/operationsAgents` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the list of OperationsAgent items that exist in a specified Fabric workspace. An OperationsAgent is a Fabric item type (currently in preview) that the workspace can contain alongside other Fabric items such as lakehouses, notebooks, or data pipelines; this call is the standard way to enumerate which OperationsAgent items are present without needing to already know their individual item IDs.

By default the listing is recursive: it returns OperationsAgent items found in the workspace and in its nested folders. A caller can narrow the scope to a single folder, or filter to a specific root folder, using optional query parameters. The results support pagination through a continuation token, so large workspaces can be listed in successive pages rather than all at once.

Each returned item carries its identifying and descriptive properties — for example its display name, description, and current operational state — rather than its full internal definition or configuration content. It is a metadata listing, not a content dump.

## What it returns or changes

The response is a list of OperationsAgent objects under a `value` array. Per the Microsoft documentation, each item includes: `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `defaultIdentity` (the item's default identity — a tenant, group, service principal, service principal profile, or user principal), `properties.state` (the agent's current state — `Active` or `Inactive`), `sensitivityLabel`, and any applied `tags`. When more results remain, the response also includes `continuationToken` and `continuationUri` for retrieving the next page.

Two optional query parameters change what's included: `recursive` (default true) controls whether nested folders are searched or only the immediate folder; `rootFolderId` scopes the listing to a specific folder instead of the whole workspace. `continuationToken` is used to page through results already in progress. This operation changes no tenant state — it is a read-only listing.

## Who can call it and at what scope

Results are scoped to the single workspace identified by the `workspaceId` path parameter — this is a caller-scoped, per-workspace listing, not a tenant-wide enumeration across all workspaces. The caller must hold at least the *viewer* role on that workspace. The required delegated scope is `Workspace.Read.All` or `Workspace.ReadWrite.All`. Supported identity: user principals (Yes). Service principals and managed identities are not supported for this operation.

## Limitations

The OperationsAgent item type is currently in Preview. Results are paginated; use the `continuationToken` (or the returned `continuationUri`) to retrieve subsequent pages. If the service rate limit is exceeded, the API returns HTTP 429 with a `Retry-After` header indicating how long to wait before retrying.
