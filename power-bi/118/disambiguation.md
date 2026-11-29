---
plane: PowerBI
spotultra_id: "118"
operation_id: Datasets_GetDatasetUsers
capability: user-access/dataset-users/get-users
method: GET
path: /v1.0/myorg/datasets/{datasetId}/users
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 118 — Datasets_GetDatasetUsers

## Commonly confused with

### PowerBI 191 — Datasets_GetDatasetUsersInGroup

This lists users for the same kind of dataset, but one that lives in a specific group/workspace, rather than in the caller's own "My Workspace".

Choose PowerBI 191 when: the dataset whose access list you need lives in a specific group/workspace, not the caller's own "My Workspace".
Choose this operation when: the dataset lives in the caller's own "My Workspace".

### PowerBI 119 — Datasets_PostDatasetUser

This grants a new permission on a My-Workspace dataset rather than listing existing ones.

Choose PowerBI 119 when: the goal is to add a new principal's access to this My-Workspace dataset, not to see who already has access.
Choose this operation when: the goal is to see the existing list of principals and their access rights.

### PowerBI 120 — Datasets_PutDatasetUser

This updates an existing permission on a My-Workspace dataset rather than listing them.

Choose PowerBI 120 when: the goal is to change a principal's existing access right on this My-Workspace dataset.
Choose this operation when: the goal is only to view the current access list, not to change it.

### PowerBI 192 — Datasets_PostDatasetUserInGroup

This grants a permission on a dataset in a specific group/workspace, not the caller's My Workspace.

Choose PowerBI 192 when: the goal is to grant access on a dataset that lives in a group/workspace.
Choose this operation when: the goal is to view the access list on a My-Workspace dataset.

### PowerBI 193 — Datasets_PutDatasetUserInGroup

This updates a permission on a dataset in a specific group/workspace, not the caller's My Workspace.

Choose PowerBI 193 when: the goal is to change a principal's access on a dataset that lives in a group/workspace.
Choose this operation when: the goal is to view the access list on a My-Workspace dataset.
