---
plane: PowerBI
spotultra_id: "193"
operation_id: Datasets_PutDatasetUserInGroup
capability: user-access/dataset-users/put-user
method: PUT
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/users
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 193 — Datasets_PutDatasetUserInGroup

## Use this when

- Someone who already has access to a dataset in a shared team workspace needs their access level changed, such as from Read to ReadReshare.
- You want to revoke a user's or group's access entirely from a workspace dataset by setting their access right to None.
- A security group's role changed and its existing access to a workspace dataset needs to be raised or lowered to match.
- You need to downgrade a principal's dataset permissions after they no longer need reshare or explore rights on a dataset in a workspace.
- You're correcting an over-broad or under-broad access right that was previously granted on a dataset that lives in a group/workspace.
