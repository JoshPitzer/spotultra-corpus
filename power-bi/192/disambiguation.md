---
plane: PowerBI
spotultra_id: "192"
operation_id: Datasets_PostDatasetUserInGroup
capability: user-access/dataset-users/post-user
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/users
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 192 — Datasets_PostDatasetUserInGroup

## Commonly confused with

### PowerBI 119 — Datasets_PostDatasetUser

This grants the same kind of permission, but on a dataset in the caller's own "My Workspace" rather than a specific group/workspace.

Choose PowerBI 119 when: the dataset to grant access on lives in the caller's own "My Workspace".
Choose this operation when: the dataset lives in a specific group/workspace.

### PowerBI 191 — Datasets_GetDatasetUsersInGroup

This lists existing permissions on a group dataset rather than granting a new one.

Choose PowerBI 191 when: the goal is to see who already has access to this group dataset, not to grant new access.
Choose this operation when: the goal is to grant a new principal access to the dataset.

### PowerBI 193 — Datasets_PutDatasetUserInGroup

This updates an existing permission rather than granting a new one.

Choose PowerBI 193 when: the principal already has an access entry on this group dataset and its level needs to change.
Choose this operation when: the principal does not yet have access and needs a new grant.

### PowerBI 118 — Datasets_GetDatasetUsers

This lists permissions on a My-Workspace dataset, not a group dataset.

Choose PowerBI 118 when: the goal is to view the access list on a dataset that lives in the caller's own "My Workspace".
Choose this operation when: the goal is to grant new access on a dataset in a group/workspace.

### PowerBI 120 — Datasets_PutDatasetUser

This updates a permission on a My-Workspace dataset, not a group dataset.

Choose PowerBI 120 when: the goal is to change a principal's access on a dataset that lives in the caller's own "My Workspace".
Choose this operation when: the goal is to grant a brand-new permission on a dataset in a group/workspace.
