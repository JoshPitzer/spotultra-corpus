---
plane: Fabric
spotultra_id: "6"
operation_id: Tenants_UpdateCapacityTenantSettingOverride
capability: tenant-settings/delegated-overrides/update-capacity-override
method: POST
path: /v1/admin/capacities/{capacityId}/delegatedTenantSettingOverrides/{tenantSettingName}/update
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 6 — Tenants_UpdateCapacityTenantSettingOverride

## Commonly confused with

### Fabric 2 — Tenants_ListCapacitiesTenantSettingsOverrides

This sibling lists overrides across every capacity in the tenant rather than changing one.

Choose Fabric 2 when: you need to see the current overrides across all capacities before deciding what to change.
Choose this operation when: you already know which capacity and setting to update, and what new value to set.

### Fabric 4 — Tenants_ListCapacityTenantSettingsOverridesByCapacityId

This sibling lists the current overrides for one specific capacity rather than changing one.

Choose Fabric 4 when: you want to see this capacity's current override values before deciding whether to change them.
Choose this operation when: you're ready to set new values for a specific override on this capacity.

### Fabric 5 — Tenants_DeleteCapacityTenantSettingOverride

This sibling removes a capacity's setting override entirely, rather than changing its value.

Choose Fabric 5 when: the override should be removed entirely, with no replacement value set.
Choose this operation when: the override should remain in place but with a different enabled state or security-group scope.

### Fabric 45 — Tenants_ListDomainsTenantSettingsOverrides

This sibling lists overrides delegated to domains, not a capacity override update.

Choose Fabric 45 when: you want to view domain-level overrides.
Choose this operation when: you want to change a capacity-level override.

### Fabric 108 — Tenants_ListWorkspacesTenantSettingsOverrides

This sibling lists overrides delegated to workspaces, not a capacity override update.

Choose Fabric 108 when: you want to view workspace-level overrides.
Choose this operation when: you want to change a capacity-level override.
