---
plane: Fabric
spotultra_id: "99"
operation_id: Tenants_UpdateTenantSetting
capability: tenant-settings/tenant-settings/update
method: POST
path: /v1/admin/tenantsettings/{tenantSettingName}/update
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 99 — Tenants_UpdateTenantSetting

## Use this when

- You need to turn a specific tenant setting on or off for the whole organization.
- You want to restrict a tenant-wide capability to particular security groups by setting its enabled or excluded groups.
- You need to change whether capacity, domain, or workspace admins are allowed to override a particular tenant setting.
- You want to update a setting's configured properties, such as a URL or an integer limit tied to that setting.
- You're rolling out a policy change and need to apply the new configuration to a named tenant setting directly.
