---
plane: PowerBI
spotultra_id: "120"
operation_id: Datasets_PutDatasetUser
capability: user-access/dataset-users/put-user
method: PUT
path: /v1.0/myorg/datasets/{datasetId}/users
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 120 — Datasets_PutDatasetUser

## Use this when

- Someone who already has access to a dataset in your own "My Workspace" needs their access level changed, such as from Read to ReadReshare.
- You want to revoke a user's or group's access entirely from a My-Workspace dataset by setting their access right to None.
- A security group's role changed and its existing access to your personal-workspace dataset needs to be raised or lowered to match.
- You need to downgrade a principal's dataset permissions after they no longer need reshare or explore rights on a My-Workspace dataset.
- You're correcting an over-broad or under-broad access right that was previously granted on a dataset you own in your own workspace.
