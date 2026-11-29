---
plane: Fabric
spotultra_id: "4"
operation_id: Tenants_ListCapacityTenantSettingsOverridesByCapacityId
capability: tenant-settings/delegated-overrides/list-capacity
method: GET
path: /v1/admin/capacities/{capacityId}/delegatedTenantSettingOverrides
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 4 — Tenants_ListCapacityTenantSettingsOverridesByCapacityId

## Spec source

`tools/sources/authoring/tenant-settings/actions/delegated-overrides.json` — the operation located by `"x-spotultra-spotultra-id": "4"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/tenant-settings/actions/delegated-overrides.json` (spec record)

Returns list of tenant setting overrides that override for given capacity Id. (`paths["/v1/admin/capacities/{capacityId}/delegatedTenantSettingOverrides"]["get"].summary`)
Permissions: the caller must be a Fabric administrator or authenticate using a service principal. (`paths["/v1/admin/capacities/{capacityId}/delegatedTenantSettingOverrides"]["get"].description`)
Required Delegated Scopes: Tenant.Read.All or Tenant.ReadWrite.All. (`paths["/v1/admin/capacities/{capacityId}/delegatedTenantSettingOverrides"]["get"].description`)
Limitations: Maximum 100 requests per minute. (`paths["/v1/admin/capacities/{capacityId}/delegatedTenantSettingOverrides"]["get"].description`)

### https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/onelake/security/authorized-access-for-principal-reference.md

Note: this API is part of a Preview release and is provided for evaluation and development purposes only; it may change based on feedback and is not recommended for production use.

### https://learn.microsoft.com/en-us/rest/api/fabric/admin/tenants/list-capacity-tenant-settings-overrides-by-capacity-id

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/admin/capacities/{capacityId}/delegatedTenantSettingOverrides`, with required path parameter `capacityId` (string, uuid) and optional query parameter `continuationToken`.
Response `CapacityTenantSettingsByCapacityIdResponse` object contains `value` (array of `CapacityTenantSetting`), plus `continuationToken` and `continuationUri`.
Each `CapacityTenantSetting` carries `settingName`, `title`, `enabled`, `canSpecifySecurityGroups`, `enabledSecurityGroups`, `excludedSecurityGroups`, `tenantSettingGroup`, `properties`, `delegateToWorkspace`, and `delegatedFrom` (Tenant, Capacity, or Domain).
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error: Forbidden — the caller doesn't have permissions to call the API.

## Upstream change

The spec copy was brought to `admin/swagger.json` paths["/capacities/{capacityId}/delegatedTenantSettingOverrides"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

The contract did not change; only the spec text did.
