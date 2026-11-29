---
plane: Fabric
spotultra_id: "728"
operation_id: Git_CreateWorkspaceRelation
capability: deployment-lifecycle/git-workspace-relations/create-workspace-relation
method: POST
path: /v1/workspaces/{workspaceId}/git/workspaceRelations
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---
# Fabric 728 — Git_CreateWorkspaceRelation

## Commonly confused with

### Fabric 718 — Git_DeleteWorkspaceRelation

This operation adds a new workspace relation; sibling Fabric 718 removes one.

Choose Fabric 718 when: you want to remove a relation, not add one.
Choose this operation when: you want to link a new related workspace.
