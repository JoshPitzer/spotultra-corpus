---
plane: PowerBI
spotultra_id: "119"
operation_id: Datasets_PostDatasetUser
capability: user-access/dataset-users/post-user
method: POST
path: /v1.0/myorg/datasets/{datasetId}/users
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 119 — Datasets_PostDatasetUser

## Use this when

- You want to give a colleague read access to a dataset that lives in your own "My Workspace".
- You need to grant a security group Read, ReadReshare, ReadExplore, or ReadReshareExplore rights on a My-Workspace dataset so its members can use it.
- Someone new needs to build reports against your personal-workspace dataset and doesn't have access to it yet.
- You're setting up sharing for a dataset you own and need to add the first round of people or groups who should be able to read, explore, or reshare it.
- You need to grant reshare rights on your My-Workspace dataset so a trusted user can extend access to others on your behalf.
