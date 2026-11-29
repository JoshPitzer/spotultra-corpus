---
plane: PowerBI
spotultra_id: "120"
operation_id: Datasets_PutDatasetUser
capability: user-access/dataset-users/put-user
method: PUT
path: /v1.0/myorg/datasets/{datasetId}/users
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 120 — Datasets_PutDatasetUser

## 1. Upgrading a colleague's access level

A dataset owner previously gave a colleague Read access to a dataset in their own "My Workspace", and now wants that colleague to also be able to reshare it. Updating the colleague's access right to ReadReshare changes their existing permission in place.

## 2. Revoking a group's access to a personal-workspace dataset

A security group no longer needs to use a dataset the owner keeps in their My Workspace. Setting that group's access right to None removes all of its permissions on the dataset.

## 3. Correcting an over-broad permission

An owner realizes a user was mistakenly given ReadWriteReshareExplore rights on their My-Workspace dataset when only Read access was intended. Updating that user's entry to Read brings the permission back in line with what was intended.
