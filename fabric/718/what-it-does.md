---
plane: Fabric
spotultra_id: "718"
operation_id: Git_DeleteWorkspaceRelation
capability: deployment-lifecycle/git-workspace-relations/delete-workspace-relation
method: DELETE
path: /v1/workspaces/{workspaceId}/git/workspaceRelations/{workspaceRelationId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---
# Fabric 718 — Git_DeleteWorkspaceRelation

## Operation

DELETE `/v1/workspaces/{workspaceId}/git/workspaceRelations/{workspaceRelationId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation deletes a Git workspace relation, identified by its ID, from the specified
workspace.

## What it returns or changes

The response carries no body on success; the workspace relation is removed.

## Who can call it and at what scope

The request is scoped to one workspace and one workspace relation within it. Both user
identities and service principal or managed identities are supported.

## Limitations

The caller must have appropriate Git integration permissions on the workspace. The service
enforces a rate limit; when exceeded, it returns HTTP 429 with a `Retry-After` header.
