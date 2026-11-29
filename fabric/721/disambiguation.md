---
plane: Fabric
spotultra_id: "721"
operation_id: Git_ListWorkspaceRelations
capability: deployment-lifecycle/git-workspace-relations/list-workspace-relations
method: GET
path: /v1/workspaces/{workspaceId}/git/workspaceRelations
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---
# Fabric 721 — Git_ListWorkspaceRelations

## Commonly confused with

### Fabric 718 — Git_DeleteWorkspaceRelation

This operation lists workspace relations; sibling Fabric 718 removes one.

Choose Fabric 718 when: you have decided to remove a relation.
Choose this operation when: you want to see the relations currently configured.
