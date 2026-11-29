---
plane: Fabric
spotultra_id: "6"
operation_id: Tenants_UpdateCapacityTenantSettingOverride
capability: tenant-settings/delegated-overrides/update-capacity-override
method: POST
path: /v1/admin/capacities/{capacityId}/delegatedTenantSettingOverrides/{tenantSettingName}/update
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 6 — Tenants_UpdateCapacityTenantSettingOverride

## Use this when

- As a Fabric administrator, you need to enable or disable a tenant setting for one specific capacity, independent of the tenant-wide default.
- You want to scope a capacity-level setting override to particular security groups, rather than applying it to the whole capacity.
- You need to allow a capacity's workspace admins to further override the setting themselves, by turning on delegation to workspace scope.
- You're correcting an existing capacity-level override with new values rather than removing it outright.
- A service principal driving a policy-rollout workflow needs to set a capacity's delegated tenant setting override programmatically.
