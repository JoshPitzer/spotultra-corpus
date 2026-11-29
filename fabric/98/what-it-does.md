---
plane: Fabric
spotultra_id: "98"
operation_id: Tenants_ListTenantSettings
capability: tenant-settings/tenant-settings/list
method: GET
path: /v1/admin/tenantsettings
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 98 — Tenants_ListTenantSettings

## Operation

GET `/v1/admin/tenantsettings` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the full list of tenant settings configured for the organization's Fabric tenant. Each entry describes one named setting: its title, whether it is currently enabled, and whether it applies to the entire organization or has been scoped to specific security groups.

The response also reports, for each setting, whether it can be delegated for override at the capacity, domain, or workspace level, and lists any security groups that have been explicitly included in or excluded from the setting. Some settings carry additional named properties — free text, URL, boolean, mail-enabled security group, or integer values — that further configure their behavior.

Results come back as a flat list of settings, though each one reports its own `tenantSettingGroup` name so related settings can be identified. The operation supports paging: when more settings exist than fit in a single response, a continuation token is returned and can be passed back on a subsequent call to retrieve the next page.

## What it returns or changes

Each tenant setting record includes `settingName`, `title`, `enabled`, `canSpecifySecurityGroups`, `enabledSecurityGroups`, `excludedSecurityGroups`, `tenantSettingGroup`, `properties`, and the three delegation flags `delegateToWorkspace`, `delegateToCapacity`, and `delegateToDomain`. The only request parameter is the optional `continuationToken`, used to page through the full settings list.

## Who can call it and at what scope

This is a tenant-admin operation under `/admin/`: it reads tenant-wide configuration for the whole organization, not anything scoped to the calling user's own workspaces or content. The caller must be a Fabric administrator, or authenticate using a service principal. The required delegated scopes are Tenant.Read.All or Tenant.ReadWrite.All. Both user identities and service principal/managed identities are supported.

## Limitations

Maximum 25 requests per minute. No other limitations are stated.
