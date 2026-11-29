---
plane: PowerBI
spotultra_id: "191"
operation_id: Datasets_GetDatasetUsersInGroup
capability: user-access/dataset-users/get-users
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/users
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 191 — Datasets_GetDatasetUsersInGroup

## 1. Auditing who has access to a team workspace's dataset

Someone managing a shared team workspace wants to confirm exactly which users, groups, and apps can see or use a dataset in that workspace before sharing a report built on top of it. Listing the dataset's users shows every current principal and the exact access right each one holds.

## 2. Verifying a permission change took effect in a workspace

After granting or updating a principal's access on a workspace dataset, the workspace admin wants to confirm the change is reflected correctly. Calling this operation (after refreshing user permissions if needed) returns the current access list to confirm.

## 3. Checking a specific principal's access level before making a change

Before updating or removing a security group's access to a dataset in a shared workspace, an admin wants to know precisely what access right that group currently holds. Listing the dataset's users surfaces that group's entry and its exact `datasetUserAccessRight`.
