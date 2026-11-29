---
plane: Fabric
spotultra_id: "2"
operation_id: Tenants_ListCapacitiesTenantSettingsOverrides
capability: tenant-settings/delegated-overrides/list-capacities
method: GET
path: /v1/admin/capacities/delegatedTenantSettingOverrides
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 2 — Tenants_ListCapacitiesTenantSettingsOverrides

## Commonly confused with

### Fabric 4 — Tenants_ListCapacityTenantSettingsOverridesByCapacityId

This sibling lists tenant setting overrides for one specific capacity identified by its capacity ID, rather than every capacity in the tenant.

Choose Fabric 4 when: you already know which single capacity you care about and only need that capacity's overrides.
Choose this operation when: you need the full tenant-wide list of capacity-level overrides across every capacity in one call.

### Fabric 5 — Tenants_DeleteCapacityTenantSettingOverride

This sibling removes one specific capacity's setting override entirely, rather than listing current overrides.

Choose Fabric 5 when: you need to delete a setting override for one specific capacity.
Choose this operation when: you need to view the current capacity-level overrides across the tenant, not remove one.

### Fabric 6 — Tenants_UpdateCapacityTenantSettingOverride

This sibling changes the value of one specific capacity's setting override, rather than listing current overrides.

Choose Fabric 6 when: you need to change the enabled state or security-group scope of one capacity's setting override.
Choose this operation when: you need to view the current capacity-level overrides across the tenant, not change one.

### Fabric 45 — Tenants_ListDomainsTenantSettingsOverrides

This sibling lists tenant setting overrides delegated to domains, not capacities.

Choose Fabric 45 when: you want to see which domains have overridden a tenant setting.
Choose this operation when: you want to see which capacities have overridden a tenant setting.

### Fabric 108 — Tenants_ListWorkspacesTenantSettingsOverrides

This sibling lists tenant setting overrides delegated to workspaces, not capacities.

Choose Fabric 108 when: you want to see which workspaces have overridden a tenant setting.
Choose this operation when: you want to see which capacities have overridden a tenant setting.
