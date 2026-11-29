---
plane: PowerBI
spotultra_id: "56"
operation_id: Admin_RotatePowerBIEncryptionKey
capability: capacities/encryption-keys/rotate
method: POST
path: /v1.0/myorg/admin/tenantKeys/{tenantKeyId}/Default.Rotate
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 56 — Admin_RotatePowerBIEncryptionKey

## Spec source

`tools/sources/authoring/capacities/actions/encryption-keys.json` — the operation located by `"x-spotultra-spotultra-id": "56"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/capacities/actions/encryption-keys.json` (spec record)

"Rotate the encryption key for Power BI workspaces assigned to a capacity." (`paths["/v1.0/myorg/admin/tenantKeys/{tenantKeyId}/Default.Rotate"]["post"].summary`)
Permissions: "The user must be a Fabric administrator." (`paths["/v1.0/myorg/admin/tenantKeys/{tenantKeyId}/Default.Rotate"]["post"].description`)
Required Scope: "Tenant.Read.All or Tenant.ReadWrite.All" (`paths["/v1.0/myorg/admin/tenantKeys/{tenantKeyId}/Default.Rotate"]["post"].description`)
Limitations: "Maximum 600 requests per hour." (`paths["/v1.0/myorg/admin/tenantKeys/{tenantKeyId}/Default.Rotate"]["post"].description`)
URI parameter: `tenantKeyId` — path, required, string (uuid), "The tenant key ID" (`paths["/v1.0/myorg/admin/tenantKeys/{tenantKeyId}/Default.Rotate"]["post"].parameters[0].description`).
Request Body (`TenantKeyRotationRequest`): `keyVaultKeyIdentifier` ("The URI that uniquely specifies the encryption key in Azure Key Vault" (`definitions["TenantKey"].properties.keyVaultKeyIdentifier.description`)).

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/rotate-power-bi-encryption-key

Interface: `POST https://api.powerbi.com/v1.0/myorg/admin/tenantKeys/{tenantKeyId}/Default.Rotate`.
Response 200 returns the updated `TenantKey` object (`id`, `name`, `keyVaultKeyIdentifier`, `isDefault`, `createdAt`, `updatedAt`).
