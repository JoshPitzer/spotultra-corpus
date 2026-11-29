---
plane: PowerBI
spotultra_id: "13"
operation_id: Admin_PatchCapacityAsAdmin
capability: capacities/patch-capacity-as-admin/patch-as-admin
method: PATCH
path: /v1.0/myorg/admin/capacities/{capacityId}
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 13 — Admin_PatchCapacityAsAdmin

## 1. Rotating a capacity's encryption key

A Fabric administrator has registered a new tenant encryption key and needs to apply it to a specific Premium capacity so the workspaces assigned to that capacity are protected by the new key going forward.

## 2. Standardizing encryption across capacities

An organization consolidating its bring-your-own-key setup wants every capacity to use the same tenant key. The administrator patches each capacity in turn, setting its `tenantKeyId` to the standardized key.

## 3. Recovering a capacity after a key change

After an encryption key was accidentally set incorrectly on a capacity, the administrator patches the capacity again with the correct `tenantKeyId` to restore the intended encryption configuration.
