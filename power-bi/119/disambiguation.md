---
plane: PowerBI
spotultra_id: "119"
operation_id: Datasets_PostDatasetUser
capability: user-access/dataset-users/post-user
method: POST
path: /v1.0/myorg/datasets/{datasetId}/users
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 119 — Datasets_PostDatasetUser

## Commonly confused with

### PowerBI 192 — Datasets_PostDatasetUserInGroup

This grants the same kind of permission, but on a dataset in a specific group/workspace, rather than in the caller's own "My Workspace".

Choose PowerBI 192 when: the dataset to grant access on lives in a specific group/workspace, not the caller's own "My Workspace".
Choose this operation when: the dataset lives in the caller's own "My Workspace".

### PowerBI 118 — Datasets_GetDatasetUsers

This lists existing permissions on a My-Workspace dataset rather than granting a new one.

Choose PowerBI 118 when: the goal is to see who already has access to this My-Workspace dataset, not to grant new access.
Choose this operation when: the goal is to grant a new principal access to the dataset.

### PowerBI 120 — Datasets_PutDatasetUser

This updates an existing permission rather than granting a new one.

Choose PowerBI 120 when: the principal already has an access entry on this My-Workspace dataset and its level needs to change.
Choose this operation when: the principal does not yet have access and needs a new grant.

### PowerBI 191 — Datasets_GetDatasetUsersInGroup

This lists permissions on a dataset in a specific group/workspace, not the caller's My Workspace.

Choose PowerBI 191 when: the goal is to view the access list on a dataset that lives in a group/workspace.
Choose this operation when: the goal is to grant new access on a My-Workspace dataset.

### PowerBI 193 — Datasets_PutDatasetUserInGroup

This updates a permission on a dataset in a specific group/workspace, not the caller's My Workspace.

Choose PowerBI 193 when: the goal is to change an existing principal's access on a dataset that lives in a group/workspace.
Choose this operation when: the goal is to grant a brand-new permission on a My-Workspace dataset.
