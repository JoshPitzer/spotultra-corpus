---
plane: PowerBI
spotultra_id: "118"
operation_id: Datasets_GetDatasetUsers
capability: user-access/dataset-users/get-users
method: GET
path: /v1.0/myorg/datasets/{datasetId}/users
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 118 — Datasets_GetDatasetUsers

## 1. Auditing who has access to a personal-workspace dataset

Someone who owns a dataset in their own "My Workspace" wants to confirm exactly which users, groups, and apps can see or use it before sharing a report built on top of it. Listing the dataset's users shows every current principal and the exact access right each one holds.

## 2. Verifying a permission change took effect

After granting or updating a principal's access on a My-Workspace dataset, the owner wants to confirm the change is reflected correctly. Calling this operation (after refreshing user permissions if needed) returns the current access list to confirm.

## 3. Checking a specific principal's access level before making a change

Before updating or removing a security group's access to a dataset, an owner wants to know precisely what access right that group currently holds. Listing the dataset's users surfaces that group's entry and its exact `datasetUserAccessRight`.
