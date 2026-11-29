---
plane: PowerBI
spotultra_id: "13"
operation_id: Admin_PatchCapacityAsAdmin
capability: capacities/patch-capacity-as-admin/patch-as-admin
method: PATCH
path: /v1.0/myorg/admin/capacities/{capacityId}
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 13 — Admin_PatchCapacityAsAdmin

## Use this when

- You're a Fabric administrator and need to change which encryption key a specific Premium capacity uses.
- You're rolling out a new tenant encryption key and need to apply it to a particular capacity.
- You're standardizing which encryption key protects the workspaces assigned to a given capacity.
- You need to update a capacity's encryption key as part of a bring-your-own-key (BYOK) rotation across the tenant.
- You already know the capacity's ID and the ID of the encryption key it should use, and need to apply that change directly.
