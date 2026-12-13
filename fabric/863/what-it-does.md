---
plane: Fabric
spotultra_id: "863"
operation_id: SemanticViews_List_(beta)
capability: lakehouse/semantic-views/list
method: GET
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/semanticViews?beta=true
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 863 — SemanticViews_List_(beta)

## Operation

GET `/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/semanticViews?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Lists the semantic views authored inside a lakehouse. Each entry gives the semantic view's `name`, which is the name the publish operation (fabric/895) takes. The results are paginated; `maxResults` sets the page size.

## What it returns or changes

This is a read operation and changes nothing. The 200 response has a `value` array whose entries carry `name`. When more results remain, `continuationToken` and `continuationUri` point to the next page.

## Who can call it and at what scope

The call is scoped to one lakehouse in one workspace. The caller needs read permission on the lakehouse. Delegated scopes: Lakehouse.Read.All, Lakehouse.ReadWrite.All, Item.Read.All or Item.ReadWrite.All. Users, service principals and managed identities are all supported.

## Limitations

This is a Beta API: the `beta` query parameter must be `true` (the MCP sends it), and it is meant for evaluation and development, not production, and may change. Semantic Views is in Preview. Only lakehouse items are supported. Documented errors are `ItemNotFound`, `InvalidItemType` (the item is not a lakehouse) and `InsufficientPrivileges`. The service enforces a rate limit and returns 429 with a `Retry-After` header, in seconds, when it is exceeded.
