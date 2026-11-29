---
plane: PowerBI
spotultra_id: "193"
operation_id: Datasets_PutDatasetUserInGroup
capability: user-access/dataset-users/put-user
method: PUT
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/users
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 193 — Datasets_PutDatasetUserInGroup

## 1. Upgrading a teammate's access level on a workspace dataset

A workspace admin previously gave a teammate Read access to a dataset in the shared workspace, and now wants that teammate to also be able to reshare it. Updating the teammate's access right to ReadReshare changes their existing permission in place.

## 2. Revoking a group's access to a workspace dataset

A security group no longer needs to use a dataset in the team's workspace. Setting that group's access right to None removes all of its permissions on the dataset.

## 3. Correcting an over-broad permission on a workspace dataset

A workspace admin realizes a user was mistakenly given ReadWriteReshareExplore rights on a workspace dataset when only Read access was intended. Updating that user's entry to Read brings the permission back in line with what was intended.
