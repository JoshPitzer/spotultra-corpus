---
plane: Fabric
spotultra_id: "99"
operation_id: Tenants_UpdateTenantSetting
capability: tenant-settings/tenant-settings/update
method: POST
path: /v1/admin/tenantsettings/{tenantSettingName}/update
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 99 — Tenants_UpdateTenantSetting

## Commonly confused with

### Fabric 98 — Tenants_ListTenantSettings

This lists all tenant settings and their current values rather than changing one.

Choose Fabric 98 when: the goal is to see the current list of tenant settings and their values, without changing anything.
Choose this operation when: the goal is to change a specific tenant setting's enabled state, delegation flags, or security-group scoping.
