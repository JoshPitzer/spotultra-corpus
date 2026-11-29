---
plane: PowerBI
spotultra_id: "192"
operation_id: Datasets_PostDatasetUserInGroup
capability: user-access/dataset-users/post-user
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/users
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 192 — Datasets_PostDatasetUserInGroup

## Use this when

- You want to give a colleague read access to a dataset that lives in a shared team workspace.
- You need to grant a security group Read, ReadReshare, ReadExplore, or ReadReshareExplore rights on a workspace dataset so its members can use it.
- Someone new joins a project and needs to build reports against a dataset in the team's workspace that they don't yet have access to.
- You're setting up sharing for a dataset in a workspace and need to add the first round of people or groups who should be able to read, explore, or reshare it.
- You need to grant reshare rights on a workspace dataset so a trusted user can extend access to others on the team's behalf.
