---
plane: Fabric
spotultra_id: "98"
operation_id: Tenants_ListTenantSettings
capability: tenant-settings/tenant-settings/list
method: GET
path: /v1/admin/tenantsettings
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 98 — Tenants_ListTenantSettings

## Use this when

- You need to see every tenant setting currently configured for your Fabric tenant, in one pass.
- You want to check whether a particular capability, such as Datamart creation or dataset certification, is enabled tenant-wide before rolling it out to users.
- You need to confirm which security groups a setting has been scoped to, or which groups are excluded from it.
- You want to know whether a setting can be delegated to capacity, domain, or workspace admins before deciding how to communicate a policy change.
- You're auditing tenant configuration and need the full inventory of settings along with their current enabled or disabled state.
- You want to read a setting's current values before changing it, so you know what to preserve.
