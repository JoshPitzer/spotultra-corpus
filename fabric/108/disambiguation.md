---
plane: Fabric
spotultra_id: "108"
operation_id: Tenants_ListWorkspacesTenantSettingsOverrides
capability: tenant-settings/delegated-overrides/list-workspaces
method: GET
path: /v1/admin/workspaces/delegatedTenantSettingOverrides
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 108 — Tenants_ListWorkspacesTenantSettingsOverrides

## Commonly confused with

### Fabric 2 — Tenants_ListCapacitiesTenantSettingsOverrides

This sibling lists tenant setting overrides delegated to capacities, not workspaces.

Choose Fabric 2 when: you want to see which capacities have overridden a tenant setting.
Choose this operation when: you want to see which workspaces have overridden a tenant setting.

### Fabric 4 — Tenants_ListCapacityTenantSettingsOverridesByCapacityId

This sibling lists overrides for one specific capacity by ID, not workspace-level overrides.

Choose Fabric 4 when: you want a single capacity's overrides.
Choose this operation when: you want the tenant-wide list of workspace-level overrides.

### Fabric 5 — Tenants_DeleteCapacityTenantSettingOverride

This sibling removes one capacity's setting override, not a workspace override.

Choose Fabric 5 when: you need to delete a capacity-level override.
Choose this operation when: you need to view workspace-level overrides, not remove a capacity one.

### Fabric 6 — Tenants_UpdateCapacityTenantSettingOverride

This sibling changes one capacity's setting override, not a workspace override.

Choose Fabric 6 when: you need to change a capacity-level override.
Choose this operation when: you need to view workspace-level overrides, not change a capacity one.

### Fabric 45 — Tenants_ListDomainsTenantSettingsOverrides

This sibling lists tenant setting overrides delegated to domains, not workspaces.

Choose Fabric 45 when: you want to see which domains have overridden a tenant setting.
Choose this operation when: you want to see which workspaces have overridden a tenant setting.
