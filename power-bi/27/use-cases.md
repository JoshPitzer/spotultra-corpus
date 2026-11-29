---
plane: PowerBI
spotultra_id: "27"
operation_id: Datasets_GetDatasetUsersAsAdmin
capability: user-access/artifact-users/dataset
method: GET
path: /v1.0/myorg/admin/datasets/{datasetId}/users
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 27 — Datasets_GetDatasetUsersAsAdmin

## 1. Tenant-wide access audit for a business-critical dataset

A Fabric administrator needs to document exactly which users, groups, and service principals can access a dataset that many reports depend on, before a security review. Calling this operation against the dataset's ID returns every principal with an access-right entry, tenant-wide, regardless of whether the administrator personally has access to it.

## 2. Investigating access after a dataset owner departs

When the person who published a dataset leaves the organization, an administrator needs to know who still has rights to it so access can be reassigned or revoked appropriately. This operation surfaces the complete list of current principals and their exact access rights without requiring the admin to first be added as a user of the dataset.

## 3. Confirming a sharing change reached the intended audience

After a team updates who a dataset is shared with, an administrator wants to confirm the change is reflected correctly at the tenant level. Calling this operation returns the current access list so the administrator can verify the expected principals and access rights are present.
