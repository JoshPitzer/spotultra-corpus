---
plane: PowerBI
spotultra_id: "192"
operation_id: Datasets_PostDatasetUserInGroup
capability: user-access/dataset-users/post-user
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/users
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 192 — Datasets_PostDatasetUserInGroup

## 1. Sharing a workspace dataset with a new team member

A workspace admin wants a new team member to be able to read and explore a dataset that lives in the team's shared workspace. Granting that colleague's UPN a ReadExplore access right gives them exactly that.

## 2. Giving a security group access to a workspace dataset

A workspace admin wants an entire security group to be able to use a dataset in a shared workspace, without adding each member individually. Granting the group's object id a ReadReshare access right covers the whole group at once.

## 3. Allowing a trusted user to reshare a workspace dataset

A workspace admin wants a specific user to not only read a dataset in the shared workspace but also be able to extend access to others. Granting that user the ReadReshare access right enables exactly that reshare capability.
