---
plane: Fabric
spotultra_id: "6"
operation_id: Tenants_UpdateCapacityTenantSettingOverride
capability: tenant-settings/delegated-overrides/update-capacity-override
method: POST
path: /v1/admin/capacities/{capacityId}/delegatedTenantSettingOverrides/{tenantSettingName}/update
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 6 — Tenants_UpdateCapacityTenantSettingOverride

## 1. Enabling a feature for one capacity ahead of a wider rollout

A Fabric administrator wants to pilot a tenant setting on a single capacity before enabling it tenant-wide. Updating that capacity's setting override with `enabled` set to true turns the feature on for just that capacity without touching the tenant-wide default.

## 2. Restricting a capacity-level override to specific security groups

An administrator has enabled a setting override for a capacity but wants it to apply only to particular teams. Updating the override's `enabledSecurityGroups` and `excludedSecurityGroups` scopes the capacity's override to the intended groups.

## 3. Allowing workspace admins on a capacity to self-manage a setting

A tenant administrator decides that workspace admins on a given capacity should be able to further customize a setting themselves. Updating the capacity's override with `delegateToWorkspace` set to true turns on that further delegation for the capacity.
