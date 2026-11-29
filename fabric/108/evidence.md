---
plane: Fabric
spotultra_id: "108"
operation_id: Tenants_ListWorkspacesTenantSettingsOverrides
capability: tenant-settings/delegated-overrides/list-workspaces
method: GET
path: /v1/admin/workspaces/delegatedTenantSettingOverrides
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 108 — Tenants_ListWorkspacesTenantSettingsOverrides

## Spec source

`tools/sources/authoring/tenant-settings/actions/delegated-overrides.json` — the operation located by `"x-spotultra-spotultra-id": "108"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/tenant-settings/actions/delegated-overrides.json` (spec record)

Returns list of workspace delegation setting overrides. (`paths["/v1/admin/workspaces/delegatedTenantSettingOverrides"]["get"].summary`)
Required Delegated Scopes: Tenant.Read.All or Tenant.ReadWrite.All. (`paths["/v1/admin/workspaces/delegatedTenantSettingOverrides"]["get"].description`)
Limitations: Maximum 25 requests per minute. (`paths["/v1/admin/workspaces/delegatedTenantSettingOverrides"]["get"].description`)

### https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/onelake/security/authorized-access-for-principal-reference.md

Note: this API is part of a Preview release and is provided for evaluation and development purposes only; it may change based on feedback and is not recommended for production use.

### https://learn.microsoft.com/en-us/rest/api/fabric/admin/tenants/list-workspaces-tenant-settings-overrides

This API supports pagination: a maximum of 10,000 records can be returned per request, and the continuation token provided in the response is used to get the next 10,000 records.
The user must be a Fabric Service Administrator or authenticate using a service principal.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/admin/workspaces/delegatedTenantSettingOverrides`, with optional query parameter `continuationToken`.
Response `WorkspaceTenantSettingOverrides` object contains `value` (array of `WorkspaceTenantSettingOverride`, each with `id` — the workspace ID, a uuid — and `tenantSettings`), plus `continuationToken` and `continuationUri`.
Each `WorkspaceTenantSetting` carries `settingName`, `title`, `enabled`, `canSpecifySecurityGroups`, `enabledSecurityGroups`, `excludedSecurityGroups`, `tenantSettingGroup`, `properties`, and `delegatedFrom` (Tenant, Capacity, or Domain); unlike the capacity and domain variants, `WorkspaceTenantSetting` has no further `delegateToWorkspace` field.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error: Forbidden — the caller doesn't have permissions to call the API.

## Upstream change

The spec copy was brought to `admin/swagger.json` paths["/workspaces/delegatedTenantSettingOverrides"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

The contract did not change; only the spec text did.
