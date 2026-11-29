---
plane: Fabric
spotultra_id: "98"
operation_id: Tenants_ListTenantSettings
capability: tenant-settings/tenant-settings/list
method: GET
path: /v1/admin/tenantsettings
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 98 — Tenants_ListTenantSettings

## Spec source

`tools/sources/authoring/tenant-settings/actions/tenant-settings.json` — the operation located by `"x-spotultra-spotultra-id": "98"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/tenant-settings/actions/tenant-settings.json` (spec record)

Returns a list of the tenant settings. (`paths["/v1/admin/tenantsettings"]["get"].summary`)
Permissions: the caller must be a Fabric administrator or authenticate using a service principal. (`paths["/v1/admin/tenantsettings"]["get"].description`)
Required Delegated Scopes: Tenant.Read.All or Tenant.ReadWrite.All. (`paths["/v1/admin/tenantsettings"]["get"].description`)
Limitations: maximum 25 requests per minute. (`paths["/v1/admin/tenantsettings"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/admin/tenants/list-tenant-settings

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/admin/tenantsettings`, with an optional `continuationToken` query parameter for paging.
Response `TenantSettings` contains `value` (array of `TenantSetting`) plus `continuationToken`/`continuationUri` for retrieving the next page.
Each `TenantSetting` carries `settingName`, `title`, `enabled`, `canSpecifySecurityGroups`, `enabledSecurityGroups`, `excludedSecurityGroups`, `tenantSettingGroup`, `properties`, `delegateToWorkspace`, `delegateToCapacity`, and `delegateToDomain`.
The 200 response lists settings in `value`, each carrying `settingName`, `title`, `enabled` and `canSpecifySecurityGroups` (always present) and, when the setting is scoped to security groups, `enabledSecurityGroups` (array of objects with `graphId` and `name`).
Error responses: 429 Too Many Requests (with `Retry-After` header) when the rate limit is exceeded; other error codes include Forbidden when the caller lacks permission to call the API.
