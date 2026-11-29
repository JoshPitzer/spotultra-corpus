---
plane: PowerBI
spotultra_id: "118"
operation_id: Datasets_GetDatasetUsers
capability: user-access/dataset-users/get-users
method: GET
path: /v1.0/myorg/datasets/{datasetId}/users
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 118 — Datasets_GetDatasetUsers

## Use this when

- You want to see exactly who currently has access to a dataset that lives in your own "My Workspace", and what level of access each person has.
- You need to confirm whether a particular user, security group, or app has been granted permission on one of your personal-workspace datasets before making a change.
- You're auditing a My-Workspace dataset's sharing before reporting on who can read, write, reshare, or explore it.
- You want to check a principal's exact access right (for example, whether it's Read versus ReadReshare) on a dataset you own, rather than just knowing they have "some" access.
- You've just changed a My-Workspace dataset's permissions and, after refreshing user permissions, want to confirm the new access list looks correct.
- You need the list of principals and access rights on a My-Workspace dataset as an input before deciding who to add, update, or remove.
