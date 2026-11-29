---
plane: Fabric
spotultra_id: "99"
operation_id: Tenants_UpdateTenantSetting
capability: tenant-settings/tenant-settings/update
method: POST
path: /v1/admin/tenantsettings/{tenantSettingName}/update
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 99 — Tenants_UpdateTenantSetting

## Operation

POST `/v1/admin/tenantsettings/{tenantSettingName}/update` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation changes the configuration of a single named tenant setting, identified by `tenantSettingName` in the request path. It sets the setting's enabled state, and can also change whether the setting can be delegated for override by capacity, domain, or workspace admins, and which security groups the setting is enabled for or excluded from.

The caller supplies the setting's new `enabled` value along with any of the optional fields it wants to change: `delegateToCapacity`, `delegateToDomain`, `delegateToWorkspace`, `enabledSecurityGroups`, `excludedSecurityGroups`, and `properties` (setting-specific values such as free text, a URL, a boolean, a mail-enabled security group, or an integer). The response confirms the change by returning the updated tenant setting record.

## What it returns or changes

The call changes tenant state: it updates the named tenant setting's `enabled` flag and, when supplied, its `delegateToCapacity`, `delegateToDomain`, `delegateToWorkspace` flags, its `enabledSecurityGroups` and `excludedSecurityGroups` lists, and its `properties`. The response body returns `tenantSettings`, an array containing the updated tenant setting with its new values.

## Who can call it and at what scope

This is a tenant-admin operation under `/admin/`: it changes tenant-wide configuration for the whole organization, not anything scoped to the calling user's own workspaces or content. The caller must be a Fabric administrator, or authenticate using a service principal. The required delegated scope is Tenant.ReadWrite.All. Both user identities and service principal/managed identities are supported.

## Limitations

Maximum 25 requests per minute.
