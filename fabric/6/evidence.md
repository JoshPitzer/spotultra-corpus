---
plane: Fabric
spotultra_id: "6"
operation_id: Tenants_UpdateCapacityTenantSettingOverride
capability: tenant-settings/delegated-overrides/update-capacity-override
method: POST
path: /v1/admin/capacities/{capacityId}/delegatedTenantSettingOverrides/{tenantSettingName}/update
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 6 — Tenants_UpdateCapacityTenantSettingOverride

## Spec source

`tools/sources/authoring/tenant-settings/actions/delegated-overrides.json` — the operation located by `"x-spotultra-spotultra-id": "6"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/tenant-settings/actions/delegated-overrides.json` (spec record)

Update given tenant setting override for given capacity Id. (`paths["/v1/admin/capacities/{capacityId}/delegatedTenantSettingOverrides/{tenantSettingName}/update"]["post"].summary`)
Permissions: the caller must be a Fabric administrator or authenticate using a service principal. (`paths["/v1/admin/capacities/{capacityId}/delegatedTenantSettingOverrides/{tenantSettingName}/update"]["post"].description`)
Required Delegated Scopes: Tenant.ReadWrite.All. (`paths["/v1/admin/capacities/{capacityId}/delegatedTenantSettingOverrides/{tenantSettingName}/update"]["post"].description`)
Limitations: Maximum 25 requests per minute. (`paths["/v1/admin/capacities/{capacityId}/delegatedTenantSettingOverrides/{tenantSettingName}/update"]["post"].description`)

### https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/onelake/security/authorized-access-for-principal-reference.md

Note: this API is part of a Preview release and is provided for evaluation and development purposes only; it may change based on feedback and is not recommended for production use.

### https://learn.microsoft.com/en-us/rest/api/fabric/admin/tenants/update-capacity-tenant-setting-override

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/admin/capacities/{capacityId}/delegatedTenantSettingOverrides/{tenantSettingName}/update`, with required path parameters `capacityId` (string, uuid) and `tenantSettingName` (string).
Request body (`UpdateCapacityTenantSettingOverrideRequest`): `enabled` (boolean, required — the status of the tenant setting, False = Disabled, True = Enabled), `delegateToWorkspace` (boolean, optional — whether the setting can be further delegated to a workspace admin), `enabledSecurityGroups` (optional array of security groups), `excludedSecurityGroups` (optional array of security groups).
Response (`UpdateCapacityTenantSettingOverrideResponse`) contains `overrides`, a list of `CapacityTenantSetting` objects reflecting the settings updated for the given capacity, each with `settingName`, `title`, `enabled`, `canSpecifySecurityGroups`, `enabledSecurityGroups`, `excludedSecurityGroups`, `tenantSettingGroup`, `properties`, `delegateToWorkspace`, and `delegatedFrom`.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error: Forbidden — the caller doesn't have permissions to call the API.

## Value source

This operation creates a capacity override when none exists. The value-source layer took
`tenantSettingName` from the overrides already set on the capacity (Fabric 4), so the first
override of a setting could not be named. The ruling `M-CAPACITY-SETTING-OVERRIDE` takes it from
the tenant settings list (Fabric 98), found with the same defect in Fabric 143 on 2026-12-17 (UTC).

## Upstream change

The spec copy was brought to `admin/swagger.json` paths["/capacities/{capacityId}/delegatedTenantSettingOverrides/{tenantSettingName}/update"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

The contract did not change; only the spec text did.
