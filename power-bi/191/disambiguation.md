---
plane: PowerBI
spotultra_id: "191"
operation_id: Datasets_GetDatasetUsersInGroup
capability: user-access/dataset-users/get-users
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/users
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 191 — Datasets_GetDatasetUsersInGroup

## Commonly confused with

### PowerBI 118 — Datasets_GetDatasetUsers

This lists users for the same kind of dataset, but one that lives in the caller's own "My Workspace" rather than a specific group/workspace.

Choose PowerBI 118 when: the dataset whose access list you need lives in the caller's own "My Workspace".
Choose this operation when: the dataset lives in a specific group/workspace.

### PowerBI 192 — Datasets_PostDatasetUserInGroup

This grants a new permission on a group dataset rather than listing existing ones.

Choose PowerBI 192 when: the goal is to add a new principal's access to this group dataset, not to see who already has access.
Choose this operation when: the goal is to see the existing list of principals and their access rights.

### PowerBI 193 — Datasets_PutDatasetUserInGroup

This updates an existing permission on a group dataset rather than listing them.

Choose PowerBI 193 when: the goal is to change a principal's existing access right on this group dataset.
Choose this operation when: the goal is only to view the current access list, not to change it.

### PowerBI 119 — Datasets_PostDatasetUser

This grants a permission on a My-Workspace dataset, not a group dataset.

Choose PowerBI 119 when: the goal is to grant access on a dataset that lives in the caller's own "My Workspace".
Choose this operation when: the goal is to view the access list on a dataset that lives in a specific group/workspace.

### PowerBI 120 — Datasets_PutDatasetUser

This updates a permission on a My-Workspace dataset, not a group dataset.

Choose PowerBI 120 when: the goal is to change a principal's access on a dataset that lives in the caller's own "My Workspace".
Choose this operation when: the goal is to view the access list on a dataset that lives in a specific group/workspace.
