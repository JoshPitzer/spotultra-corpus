---
plane: PowerBI
spotultra_id: "55"
operation_id: Admin_AddPowerBIEncryptionKey
capability: capacities/encryption-keys/add
method: POST
path: /v1.0/myorg/admin/tenantKeys
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 55 — Admin_AddPowerBIEncryptionKey

## Spec source

`tools/sources/authoring/capacities/actions/encryption-keys.json` — the operation located by `"x-spotultra-spotultra-id": "55"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/capacities/actions/encryption-keys.json` (spec record)

"Adds an encryption key for Power BI workspaces assigned to a capacity." (`paths["/v1.0/myorg/admin/tenantKeys"]["post"].summary`)
Permissions: "The user must be a Fabric administrator." (`paths["/v1.0/myorg/admin/tenantKeys"]["post"].description`)
Required Scope: "Tenant.Read.All or Tenant.ReadWrite.All" (`paths["/v1.0/myorg/admin/tenantKeys"]["post"].description`)
Limitations: "Maximum 600 requests per hour." (`paths["/v1.0/myorg/admin/tenantKeys"]["post"].description`)
Request Body (`TenantKeyCreationRequest`): `name` ("The name of the encryption key" (`definitions["TenantKey"].properties.name.description`)), `keyVaultKeyIdentifier` ("The URI that uniquely specifies an encryption key in Azure Key Vault" (`definitions["TenantKeyCreationRequest"].properties.keyVaultKeyIdentifier.description`)), `isDefault` ("Whether an encryption key is the default key for the entire tenant. Any newly created capacity inherits the default key." (`definitions["TenantKeyCreationRequest"].properties.isDefault.description`)), `activate` ("Whether to activate any inactivated capacities and to use this key for its encryption" (`definitions["TenantKeyCreationRequest"].properties.activate.description`)).

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/add-power-bi-encryption-key

Interface: `POST https://api.powerbi.com/v1.0/myorg/admin/tenantKeys`.
Response 200 returns the created `TenantKey` object (`id`, `name`, `keyVaultKeyIdentifier`, `isDefault`, `createdAt`, `updatedAt`).
