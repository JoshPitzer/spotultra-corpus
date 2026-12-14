---
plane: Fabric
spotultra_id: "895"
operation_id: SemanticViews_Publish_(beta)
capability: lakehouse/semantic-views/publish
method: POST
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/semanticViews/{semanticViewName}/publish?beta=true
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 895 — SemanticViews_Publish_(beta)

## Operation

POST `/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/semanticViews/{semanticViewName}/publish?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Publishes a semantic view authored inside a lakehouse: it compiles the named view into a governed, read-only Direct Lake semantic model. The authored view stays the source of truth, and publishing the same view again updates the same semantic model rather than creating another.

## What it returns or changes

Returns 200 with `semanticModel` (the `id` and `workspaceId` of the model produced or updated) and `warnings` (non-fatal issues, each with `code`, `message` and, where known, `sourcePath`, `line` and `column` in the authored source). The contract also allows 202 with `Location`, `x-ms-operation-id` and `Retry-After` headers while the work is in progress, to be followed with fabric/91 and, for the result, fabric/92. Documented errors are `ItemNotFound`, `InvalidItemType`, `SemanticViewNotFoundOrEmpty`, `UnsupportedSemanticViewContent` and `SemanticModelNameConflict` (the target model name is already used by a user-owned model).

## Who can call it and at what scope

The change is scoped to one lakehouse in one workspace and the semantic model it produces. The caller needs read and write permissions on the lakehouse. Delegated scopes: Lakehouse.ReadWrite.All or Item.ReadWrite.All. Users, service principals and managed identities are all supported.

## Limitations

This is a Beta API: the `beta` query parameter must be `true` (the MCP sends it), and it is meant for evaluation and development, not production, and may change. Semantic Views is in Preview. Only lakehouse items are supported. In this release the call always completes synchronously with 200, but clients must also handle 202 for future asynchronous completion. The service enforces a rate limit and returns 429 with a `Retry-After` header, in seconds, when it is exceeded.
