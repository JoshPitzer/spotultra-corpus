---
plane: Fabric
spotultra_id: "728"
operation_id: Git_CreateWorkspaceRelation
capability: deployment-lifecycle/git-workspace-relations/create-workspace-relation
method: POST
path: /v1/workspaces/{workspaceId}/git/workspaceRelations
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---
# Fabric 728 — Git_CreateWorkspaceRelation

## Operation

POST `/v1/workspaces/{workspaceId}/git/workspaceRelations` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new workspace relation between the specified workspace and a related
workspace, for Git integration purposes.

## What it returns or changes

On success (201) the response body is the newly created workspace relation.

## Who can call it and at what scope

The request is scoped to one workspace; the caller must have appropriate Git integration
permissions. Both user identities and service principal or managed identities are supported.

## Limitations

The service enforces a rate limit; when exceeded, it returns HTTP 429 with a `Retry-After`
header.
