---
plane: PowerBI
spotultra_id: "120"
operation_id: Datasets_PutDatasetUser
capability: user-access/dataset-users/put-user
method: PUT
path: /v1.0/myorg/datasets/{datasetId}/users
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 120 — Datasets_PutDatasetUser

## Commonly confused with

### PowerBI 193 — Datasets_PutDatasetUserInGroup

This updates the same kind of permission, but on a dataset in a specific group/workspace, rather than in the caller's own "My Workspace".

Choose PowerBI 193 when: the dataset whose permission needs updating lives in a specific group/workspace, not the caller's own "My Workspace".
Choose this operation when: the dataset lives in the caller's own "My Workspace".

### PowerBI 118 — Datasets_GetDatasetUsers

This lists existing permissions on a My-Workspace dataset rather than changing one.

Choose PowerBI 118 when: the goal is to see the current access list on this My-Workspace dataset, not to change an entry.
Choose this operation when: the goal is to change a principal's existing access right.

### PowerBI 119 — Datasets_PostDatasetUser

This grants a brand-new permission rather than updating an existing one.

Choose PowerBI 119 when: the principal does not yet have an access entry on this My-Workspace dataset.
Choose this operation when: the principal already has an access entry and its level needs to change.

### PowerBI 191 — Datasets_GetDatasetUsersInGroup

This lists permissions on a dataset in a specific group/workspace, not the caller's My Workspace.

Choose PowerBI 191 when: the goal is to view the access list on a dataset that lives in a group/workspace.
Choose this operation when: the goal is to update an existing principal's access on a My-Workspace dataset.

### PowerBI 192 — Datasets_PostDatasetUserInGroup

This grants a new permission on a dataset in a specific group/workspace, not the caller's My Workspace.

Choose PowerBI 192 when: the goal is to grant a brand-new permission on a dataset that lives in a group/workspace.
Choose this operation when: the goal is to update an existing principal's access right on a My-Workspace dataset.
