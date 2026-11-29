---
plane: PowerBI
spotultra_id: "119"
operation_id: Datasets_PostDatasetUser
capability: user-access/dataset-users/post-user
method: POST
path: /v1.0/myorg/datasets/{datasetId}/users
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 119 — Datasets_PostDatasetUser

## 1. Sharing a personal-workspace dataset with a new colleague

A dataset owner has built a dataset in their own "My Workspace" and wants a colleague to be able to read and explore it. Granting that colleague's UPN a ReadExplore access right gives them exactly that.

## 2. Giving a security group access to a My-Workspace dataset

A team lead wants an entire security group to be able to use a dataset they own in their personal workspace, without adding each member individually. Granting the group's object id a ReadReshare access right covers the whole group at once.

## 3. Allowing a trusted user to reshare a dataset on the owner's behalf

An owner wants a specific user to not only read their My-Workspace dataset but also be able to extend access to others. Granting that user the ReadReshare access right enables exactly that reshare capability.
