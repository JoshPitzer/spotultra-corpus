---
plane: Fabric
spotultra_id: "718"
operation_id: Git_DeleteWorkspaceRelation
capability: deployment-lifecycle/git-workspace-relations/delete-workspace-relation
method: DELETE
path: /v1/workspaces/{workspaceId}/git/workspaceRelations/{workspaceRelationId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---
# Fabric 718 — Git_DeleteWorkspaceRelation

## Use this when

- You want to remove a workspace relation used for Git integration.
- You already have the relation's ID.
