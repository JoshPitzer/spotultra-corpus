---
plane: PowerBI
spotultra_id: "193"
operation_id: Datasets_PutDatasetUserInGroup
capability: user-access/dataset-users/put-user
method: PUT
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/users
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 193 — Datasets_PutDatasetUserInGroup

## Commonly confused with

### PowerBI 120 — Datasets_PutDatasetUser

This updates the same kind of permission, but on a dataset in the caller's own "My Workspace" rather than a specific group/workspace.

Choose PowerBI 120 when: the dataset whose permission needs updating lives in the caller's own "My Workspace".
Choose this operation when: the dataset lives in a specific group/workspace.

### PowerBI 191 — Datasets_GetDatasetUsersInGroup

This lists existing permissions on a group dataset rather than changing one.

Choose PowerBI 191 when: the goal is to see the current access list on this group dataset, not to change an entry.
Choose this operation when: the goal is to change a principal's existing access right.

### PowerBI 192 — Datasets_PostDatasetUserInGroup

This grants a brand-new permission rather than updating an existing one.

Choose PowerBI 192 when: the principal does not yet have an access entry on this group dataset.
Choose this operation when: the principal already has an access entry and its level needs to change.

### PowerBI 118 — Datasets_GetDatasetUsers

This lists permissions on a My-Workspace dataset, not a group dataset.

Choose PowerBI 118 when: the goal is to view the access list on a dataset that lives in the caller's own "My Workspace".
Choose this operation when: the goal is to update an existing principal's access on a dataset in a group/workspace.

### PowerBI 119 — Datasets_PostDatasetUser

This grants a new permission on a My-Workspace dataset, not a group dataset.

Choose PowerBI 119 when: the goal is to grant a brand-new permission on a dataset that lives in the caller's own "My Workspace".
Choose this operation when: the goal is to update an existing principal's access right on a dataset in a group/workspace.
