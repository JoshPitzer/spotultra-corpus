---
plane: Fabric
spotultra_id: "99"
operation_id: Tenants_UpdateTenantSetting
capability: tenant-settings/tenant-settings/update
method: POST
path: /v1/admin/tenantsettings/{tenantSettingName}/update
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 99 — Tenants_UpdateTenantSetting

## Spec source

`tools/sources/authoring/tenant-settings/actions/tenant-settings.json` — the operation located by `"x-spotultra-spotultra-id": "99"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/tenant-settings/actions/tenant-settings.json` (spec record)

Update a given tenant setting. (`paths["/v1/admin/tenantsettings/{tenantSettingName}/update"]["post"].summary`)
Permissions: the caller must be a Fabric administrator or authenticate using a service principal. (`paths["/v1/admin/tenantsettings/{tenantSettingName}/update"]["post"].description`)
Required Delegated Scopes: Tenant.ReadWrite.All. (`paths["/v1/admin/tenantsettings/{tenantSettingName}/update"]["post"].description`)
Limitations: maximum 25 requests per minute. (`paths["/v1/admin/tenantsettings/{tenantSettingName}/update"]["post"].description`)

### https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/onelake/security/authorized-access-for-principal-reference.md

Note: this API is part of a Preview release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use.

### https://learn.microsoft.com/en-us/rest/api/fabric/admin/tenants/update-tenant-setting

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/admin/tenantsettings/{tenantSettingName}/update`.
URI parameter: `tenantSettingName` (path, required, string) — the name of the tenant setting to update.
Request body (`UpdateTenantSettingRequest`): `enabled` (required boolean — False disables, True enables the setting), plus optional `delegateToCapacity`, `delegateToDomain`, `delegateToWorkspace` (each a boolean controlling whether the corresponding admin type can override the setting), `enabledSecurityGroups`, `excludedSecurityGroups` (arrays of security groups), and `properties` (array of setting-specific properties).
Response (`UpdateTenantSettingResponse`) returns `tenantSettings`, an array of the tenant settings that were updated.
A request names the setting in the `{tenantSettingName}` path segment of `POST /v1/admin/tenantsettings/{tenantSettingName}/update` and sends the required `enabled` boolean, optionally with `enabledSecurityGroups` entries (each with required `graphId` and `name` strings) and `properties` entries (each with optional `name`, `value` and `type` strings).
Error responses: 429 Too Many Requests (with `Retry-After` header) when the rate limit is exceeded; other error codes include Forbidden when the caller lacks permission to call the API.

## Upstream change

The spec copy was brought to `admin/swagger.json` paths["/tenantsettings/{tenantSettingName}/update"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

The contract did not change; only the spec text did.
