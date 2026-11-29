---
plane: Fabric
spotultra_id: "45"
operation_id: Tenants_ListDomainsTenantSettingsOverrides
capability: tenant-settings/delegated-overrides/list-domains
method: GET
path: /v1/admin/domains/delegatedTenantSettingOverrides
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 45 — Tenants_ListDomainsTenantSettingsOverrides

## Commonly confused with

### Fabric 2 — Tenants_ListCapacitiesTenantSettingsOverrides

This sibling lists tenant setting overrides delegated to capacities, not domains.

Choose Fabric 2 when: you want to see which capacities have overridden a tenant setting.
Choose this operation when: you want to see which domains have overridden a tenant setting.

### Fabric 4 — Tenants_ListCapacityTenantSettingsOverridesByCapacityId

This sibling lists overrides for one specific capacity by ID, not domain-level overrides.

Choose Fabric 4 when: you want a single capacity's overrides.
Choose this operation when: you want the tenant-wide list of domain-level overrides.

### Fabric 5 — Tenants_DeleteCapacityTenantSettingOverride

This sibling removes one capacity's setting override, not a domain override.

Choose Fabric 5 when: you need to delete a capacity-level override.
Choose this operation when: you need to view domain-level overrides, not remove a capacity one.

### Fabric 6 — Tenants_UpdateCapacityTenantSettingOverride

This sibling changes one capacity's setting override, not a domain override.

Choose Fabric 6 when: you need to change a capacity-level override.
Choose this operation when: you need to view domain-level overrides, not change a capacity one.

### Fabric 108 — Tenants_ListWorkspacesTenantSettingsOverrides

This sibling lists tenant setting overrides delegated to workspaces, not domains.

Choose Fabric 108 when: you want to see which workspaces have overridden a tenant setting.
Choose this operation when: you want to see which domains have overridden a tenant setting.
