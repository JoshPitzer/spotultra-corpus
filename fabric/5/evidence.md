---
plane: Fabric
spotultra_id: "5"
operation_id: Tenants_DeleteCapacityTenantSettingOverride
capability: tenant-settings/delegated-overrides/delete-capacity-override
method: DELETE
path: /v1/admin/capacities/{capacityId}/delegatedTenantSettingOverrides/{tenantSettingName}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 5 — Tenants_DeleteCapacityTenantSettingOverride

## Spec source

`tools/sources/authoring/tenant-settings/actions/delegated-overrides.json` — the operation located by `"x-spotultra-spotultra-id": "5"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/tenant-settings/actions/delegated-overrides.json` (spec record)

Remove given tenant setting override for given capacity Id. (`paths["/v1/admin/capacities/{capacityId}/delegatedTenantSettingOverrides/{tenantSettingName}"]["delete"].summary`)
Permissions: the caller must be a Fabric administrator or authenticate using a service principal. (`paths["/v1/admin/capacities/{capacityId}/delegatedTenantSettingOverrides/{tenantSettingName}"]["delete"].description`)
Required Delegated Scopes: Tenant.ReadWrite.All. (`paths["/v1/admin/capacities/{capacityId}/delegatedTenantSettingOverrides/{tenantSettingName}"]["delete"].description`)
Limitations: Maximum 25 requests per minute. (`paths["/v1/admin/capacities/{capacityId}/delegatedTenantSettingOverrides/{tenantSettingName}"]["delete"].description`)

### https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/onelake/security/authorized-access-for-principal-reference.md

Note: this API is part of a Preview release and is provided for evaluation and development purposes only; it may change based on feedback and is not recommended for production use.

### https://learn.microsoft.com/en-us/rest/api/fabric/admin/tenants/delete-capacity-tenant-setting-override

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `DELETE https://api.fabric.microsoft.com/v1/admin/capacities/{capacityId}/delegatedTenantSettingOverrides/{tenantSettingName}`, with required path parameters `capacityId` (string, uuid) and `tenantSettingName` (string).
200 OK response has no response body — the operation was successful.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error: Forbidden — the caller doesn't have permissions to call the API.

## Upstream change

The spec copy was brought to `admin/swagger.json` paths["/capacities/{capacityId}/delegatedTenantSettingOverrides/{tenantSettingName}"].delete in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

The contract did not change; only the spec text did.
