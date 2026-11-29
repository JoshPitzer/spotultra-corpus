---
plane: Fabric
spotultra_id: "4"
operation_id: Tenants_ListCapacityTenantSettingsOverridesByCapacityId
capability: tenant-settings/delegated-overrides/list-capacity
method: GET
path: /v1/admin/capacities/{capacityId}/delegatedTenantSettingOverrides
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 4 — Tenants_ListCapacityTenantSettingsOverridesByCapacityId

## 1. Troubleshooting a capacity-specific feature discrepancy

A Fabric administrator is told that a feature behaves differently on one capacity than on the rest of the tenant. Pulling that capacity's tenant setting overrides by its ID quickly reveals whether the difference is caused by a capacity-level override rather than a tenant-wide setting.

## 2. Verifying overrides before decommissioning a capacity

Before a capacity is decommissioned, an administrator needs to confirm which tenant settings had been overridden for it, so any dependent configuration can be accounted for elsewhere. This operation returns exactly that capacity's current override list by supplying its ID.

## 3. Confirming a delegation change took effect on one capacity

After a capacity admin reports that they enabled or disabled a delegated setting, a tenant administrator wants to confirm the change is reflected for that specific capacity. Calling this operation with the capacity's ID returns its current override state for verification.
