---
plane: Fabric
spotultra_id: "2"
operation_id: Tenants_ListCapacitiesTenantSettingsOverrides
capability: tenant-settings/delegated-overrides/list-capacities
method: GET
path: /v1/admin/capacities/delegatedTenantSettingOverrides
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 2 — Tenants_ListCapacitiesTenantSettingsOverrides

## Use this when

- As a Fabric administrator, you need to see every tenant setting that's been overridden at the capacity level, across all capacities in the tenant, in one call.
- You're auditing which capacities have diverged from the tenant's default settings and by how much.
- You want to build a governance report of capacity-level setting overrides without querying each capacity one at a time.
- You need to identify which capacities have a particular setting delegated to their workspace admins.
- Before changing a tenant-wide policy, you want to see how widely that setting has already been overridden at the capacity scope.
- A service principal running an automated compliance scan needs to enumerate capacity-level tenant setting overrides tenant-wide.
