---
plane: Fabric
spotultra_id: "4"
operation_id: Tenants_ListCapacityTenantSettingsOverridesByCapacityId
capability: tenant-settings/delegated-overrides/list-capacity
method: GET
path: /v1/admin/capacities/{capacityId}/delegatedTenantSettingOverrides
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 4 — Tenants_ListCapacityTenantSettingsOverridesByCapacityId

## Commonly confused with

### Fabric 2 — Tenants_ListCapacitiesTenantSettingsOverrides

This sibling lists tenant setting overrides across every capacity in the tenant in one call, rather than for a single capacity by ID.

Choose Fabric 2 when: you need a tenant-wide listing of capacity-level overrides across all capacities.
Choose this operation when: you already know the one capacity you care about and only need its overrides.

### Fabric 5 — Tenants_DeleteCapacityTenantSettingOverride

This sibling removes a setting override for the given capacity, rather than listing its current overrides.

Choose Fabric 5 when: you need to delete a specific setting override for this capacity.
Choose this operation when: you need to view this capacity's current overrides, not remove one.

### Fabric 6 — Tenants_UpdateCapacityTenantSettingOverride

This sibling changes the value of a setting override for the given capacity, rather than listing its current overrides.

Choose Fabric 6 when: you need to change the enabled state or security-group scope of a setting override on this capacity.
Choose this operation when: you need to view this capacity's current overrides, not change one.

### Fabric 45 — Tenants_ListDomainsTenantSettingsOverrides

This sibling lists tenant setting overrides delegated to domains, not to a specific capacity.

Choose Fabric 45 when: you want overrides delegated to domains.
Choose this operation when: you want the overrides for one specific capacity.

### Fabric 108 — Tenants_ListWorkspacesTenantSettingsOverrides

This sibling lists tenant setting overrides delegated to workspaces, not to a specific capacity.

Choose Fabric 108 when: you want overrides delegated to workspaces.
Choose this operation when: you want the overrides for one specific capacity.
