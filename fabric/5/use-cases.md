---
plane: Fabric
spotultra_id: "5"
operation_id: Tenants_DeleteCapacityTenantSettingOverride
capability: tenant-settings/delegated-overrides/delete-capacity-override
method: DELETE
path: /v1/admin/capacities/{capacityId}/delegatedTenantSettingOverrides/{tenantSettingName}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 5 — Tenants_DeleteCapacityTenantSettingOverride

## 1. Reverting a capacity to tenant-wide defaults

A Fabric administrator decides a capacity should no longer have its own version of a tenant setting and should follow the tenant-wide default instead. Deleting the capacity's override for that setting removes the deviation, so the capacity's effective value falls back to whatever applies without the override.

## 2. Cleaning up overrides before decommissioning a capacity

Before a capacity is retired, an administrator wants to remove any tenant setting overrides that were configured for it, so the decommissioning leaves no orphaned delegation configuration behind. This operation deletes a named override for the capacity as part of that cleanup.

## 3. Correcting a misconfigured capacity-level override

A capacity admin had overridden a tenant setting incorrectly, and the tenant administrator needs to undo that change entirely rather than adjust it to a different value. Deleting the override removes it outright, leaving the capacity without a capacity-level override for that setting.
