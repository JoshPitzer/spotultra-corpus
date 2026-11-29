---
plane: Fabric
spotultra_id: "4"
operation_id: Tenants_ListCapacityTenantSettingsOverridesByCapacityId
capability: tenant-settings/delegated-overrides/list-capacity
method: GET
path: /v1/admin/capacities/{capacityId}/delegatedTenantSettingOverrides
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 4 — Tenants_ListCapacityTenantSettingsOverridesByCapacityId

## Use this when

- As a Fabric administrator, you already know which capacity you're investigating and need exactly that capacity's tenant setting overrides.
- You're troubleshooting why a Fabric feature behaves differently on one capacity and want to see which tenant settings have been overridden for it.
- You need to confirm whether a specific setting has been overridden for a particular capacity before changing tenant-wide policy.
- You're reviewing a single capacity as part of a capacity-onboarding or capacity-decommissioning checklist and need its current override state.
- A service principal or automation tool needs to check one capacity's delegated tenant settings without pulling the overrides for every capacity in the tenant.
