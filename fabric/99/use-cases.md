---
plane: Fabric
spotultra_id: "99"
operation_id: Tenants_UpdateTenantSetting
capability: tenant-settings/tenant-settings/update
method: POST
path: /v1/admin/tenantsettings/{tenantSettingName}/update
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 99 — Tenants_UpdateTenantSetting

## 1. Turning on a tenant-wide capability

A tenant admin decides to enable a Fabric capability, such as Datamart creation, for the organization. They update the corresponding tenant setting's `enabled` value to true so the capability becomes available.

## 2. Restricting a setting to specific security groups

A tenant admin wants a tenant setting to apply only to a pilot group of users rather than the whole organization. They update the setting with an `enabledSecurityGroups` list naming the pilot group, scoping the capability before it is rolled out more broadly.

## 3. Changing who can override a setting

A tenant admin decides that workspace admins should no longer be able to override a particular tenant setting. They update the setting's `delegateToWorkspace` flag to false, removing that delegation while leaving the rest of the setting's configuration unchanged.
