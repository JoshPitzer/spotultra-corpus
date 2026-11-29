---
plane: PowerBI
spotultra_id: "16"
operation_id: Capacities_GetCapacityUsersAsAdmin
capability: user-access/artifact-users/capacity
method: GET
path: /v1.0/myorg/admin/capacities/{capacityId}/users
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 16 — Capacities_GetCapacityUsersAsAdmin

## 1. Verifying who can administer a shared capacity

A Fabric administrator wants to confirm exactly which principals hold Admin rights on a capacity that several business units share, so unauthorized administrators can be identified. This operation returns every principal with an access-right entry on the capacity, tenant-wide.

## 2. Troubleshooting a failed workspace assignment

When a user reports they can't assign a workspace to a capacity, an administrator needs to check whether that user actually holds Assign (contributor) rights on the capacity. Calling this operation surfaces the user's exact `capacityUserAccessRight` without the admin needing personal access to the capacity.

## 3. Pre-decommission access review

Before retiring or reorganizing a capacity, an administrator wants a full list of who currently has any access to it so those principals can be notified or reassigned. This operation returns the complete tenant-wide access list for the capacity in one call.
