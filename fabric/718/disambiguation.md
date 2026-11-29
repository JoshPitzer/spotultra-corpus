---
plane: Fabric
spotultra_id: "718"
operation_id: Git_DeleteWorkspaceRelation
capability: deployment-lifecycle/git-workspace-relations/delete-workspace-relation
method: DELETE
path: /v1/workspaces/{workspaceId}/git/workspaceRelations/{workspaceRelationId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---
# Fabric 718 — Git_DeleteWorkspaceRelation

## Commonly confused with

### Fabric 721 — Git_ListWorkspaceRelations

This operation removes a workspace relation; sibling Fabric 721 lists them.

Choose Fabric 721 when: you just want to see the relations, not remove one.
Choose this operation when: you have decided to remove a workspace relation.

### Fabric 728 — Git_CreateWorkspaceRelation

This operation removes a workspace relation; sibling Fabric 728 creates one.

Choose Fabric 728 when: you want to add a relation, not remove one.
Choose this operation when: you want to remove an existing workspace relation.
