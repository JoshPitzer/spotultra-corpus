---
plane: Fabric
spotultra_id: "98"
operation_id: Tenants_ListTenantSettings
capability: tenant-settings/tenant-settings/list
method: GET
path: /v1/admin/tenantsettings
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 98 — Tenants_ListTenantSettings

## Commonly confused with

### Fabric 99 — Tenants_UpdateTenantSetting

This changes one tenant setting's value rather than listing all of them.

Choose Fabric 99 when: the goal is to change a specific tenant setting's enabled state, delegation flags, or security-group scoping.
Choose this operation when: the goal is only to see the current list of tenant settings and their values, not to change anything.
