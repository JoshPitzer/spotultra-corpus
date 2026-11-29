---
plane: PowerBI
spotultra_id: "24"
operation_id: Dataflows_GetDataflowUsersAsAdmin
capability: user-access/artifact-users/dataflow
method: GET
path: /v1.0/myorg/admin/dataflows/{dataflowId}/users
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 24 — Dataflows_GetDataflowUsersAsAdmin

## 1. Tenant-wide access audit for a shared data-prep dataflow

A Fabric administrator needs to document exactly which users, groups, and service principals can access a dataflow that feeds multiple downstream datasets, before a security review. Calling this operation against the dataflow's ID returns every principal with an access-right entry, tenant-wide, regardless of whether the administrator personally has access to it.

## 2. Investigating access after a dataflow owner departs

When the person who built a dataflow leaves the organization, an administrator needs to know who still has rights to it so access can be reassigned or revoked appropriately. This operation surfaces the complete list of current principals and their exact access rights without requiring the admin to first be added as a user of the dataflow.

## 3. Confirming a sharing change reached the intended audience

After a team updates who a dataflow is shared with, an administrator wants to confirm the change is reflected correctly at the tenant level. Calling this operation returns the current access list so the administrator can verify the expected principals and access rights are present.
