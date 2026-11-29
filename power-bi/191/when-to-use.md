---
plane: PowerBI
spotultra_id: "191"
operation_id: Datasets_GetDatasetUsersInGroup
capability: user-access/dataset-users/get-users
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/users
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 191 — Datasets_GetDatasetUsersInGroup

## Use this when

- You want to see exactly who currently has access to a dataset that lives in a specific team workspace, and what level of access each person has.
- You need to confirm whether a particular user, security group, or app has been granted permission on a dataset that lives inside a shared workspace.
- You're auditing sharing on a dataset that belongs to a workspace before reporting on who can read, write, reshare, or explore it.
- You want to check a principal's exact access right (for example, whether it's Read versus ReadReshare) on a workspace dataset, rather than just knowing they have "some" access.
- You've just changed a workspace dataset's permissions and, after refreshing user permissions, want to confirm the new access list looks correct.
- You need the list of principals and access rights on a workspace dataset as an input before deciding who to add, update, or remove.
