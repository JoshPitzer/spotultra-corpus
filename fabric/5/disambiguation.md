---
plane: Fabric
spotultra_id: "5"
operation_id: Tenants_DeleteCapacityTenantSettingOverride
capability: tenant-settings/delegated-overrides/delete-capacity-override
method: DELETE
path: /v1/admin/capacities/{capacityId}/delegatedTenantSettingOverrides/{tenantSettingName}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 5 — Tenants_DeleteCapacityTenantSettingOverride

## Commonly confused with

### Fabric 2 — Tenants_ListCapacitiesTenantSettingsOverrides

This sibling lists overrides across every capacity in the tenant rather than removing a single override.

Choose Fabric 2 when: you need to see the current overrides across all capacities before deciding what to change.
Choose this operation when: you already know which capacity and setting to remove the override from.

### Fabric 4 — Tenants_ListCapacityTenantSettingsOverridesByCapacityId

This sibling lists the current overrides for one specific capacity rather than removing one.

Choose Fabric 4 when: you want to see this capacity's current overrides before acting on them.
Choose this operation when: you're ready to delete a specific override for this capacity.

### Fabric 6 — Tenants_UpdateCapacityTenantSettingOverride

This sibling changes a capacity's setting override to a new value, rather than removing it entirely.

Choose Fabric 6 when: the override should remain in place but with a different enabled state or security-group scope.
Choose this operation when: the override should be removed entirely, with no replacement value set.

### Fabric 45 — Tenants_ListDomainsTenantSettingsOverrides

This sibling lists overrides delegated to domains, not a capacity override removal.

Choose Fabric 45 when: you want to view domain-level overrides.
Choose this operation when: you want to delete a capacity-level override.

### Fabric 108 — Tenants_ListWorkspacesTenantSettingsOverrides

This sibling lists overrides delegated to workspaces, not a capacity override removal.

Choose Fabric 108 when: you want to view workspace-level overrides.
Choose this operation when: you want to delete a capacity-level override.
