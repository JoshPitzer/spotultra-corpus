---
plane: Fabric
spotultra_id: "721"
operation_id: Git_ListWorkspaceRelations
capability: deployment-lifecycle/git-workspace-relations/list-workspace-relations
method: GET
path: /v1/workspaces/{workspaceId}/git/workspaceRelations
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---
# Fabric 721 — Git_ListWorkspaceRelations

## Operation

GET `/v1/workspaces/{workspaceId}/git/workspaceRelations` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns a paginated list of Git workspace relations configured for the specified
workspace.

## What it returns or changes

The response body carries a `value` array of workspace relation summaries plus
`continuationToken`/`continuationUri` for paging.

## Who can call it and at what scope

The request is scoped to one workspace. Both user identities and service principal or managed
identities are supported.

## Limitations

The service enforces a rate limit; when exceeded, it returns HTTP 429 with a `Retry-After`
header.
