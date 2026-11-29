---
plane: PowerBI
spotultra_id: "54"
operation_id: Admin_GetPowerBIEncryptionKeys
capability: capacities/encryption-keys/list
method: GET
path: /v1.0/myorg/admin/tenantKeys
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 54 — Admin_GetPowerBIEncryptionKeys

## Spec source

`tools/sources/authoring/capacities/actions/encryption-keys.json` — the operation located by `"x-spotultra-spotultra-id": "54"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/capacities/actions/encryption-keys.json` (spec record)

"Returns the encryption keys for the tenant." (`paths["/v1.0/myorg/admin/tenantKeys"]["get"].summary`)
Permissions: "The user must be a Fabric administrator or authenticate using a service principal." (`paths["/v1.0/myorg/admin/tenantKeys"]["get"].description`) "Delegated permissions are supported." (`paths["/v1.0/myorg/admin/tenantKeys"]["get"].description`) "When running under service prinicipal authentication, an app **must not** have any admin-consent required premissions for Power BI set on it in the Azure portal." (`paths["/v1.0/myorg/admin/tenantKeys"]["get"].description`)
Required Scope: "Tenant.Read.All or Tenant.ReadWrite.All" (`paths["/v1.0/myorg/admin/tenantKeys"]["get"].description`) — "Relevant only when authenticating via a standard delegated admin access token. Must not be present when authentication via a service principal is used." (`paths["/v1.0/myorg/admin/tenantKeys"]["get"].description`)
Limitations: "Maximum 200 requests per hour." (`paths["/v1.0/myorg/admin/tenantKeys"]["get"].description`)
Response 200 returns a `TenantKeys` object with a `value` array of `TenantKey` items, each with `id`, `name`, `keyVaultKeyIdentifier`, `isDefault` ("Whether the encryption key is the default key for the entire tenant. Any newly created capacity inherits the default key." (`definitions["TenantKey"].properties.isDefault.description`)), `createdAt`, `updatedAt`.

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/get-power-bi-encryption-keys

Interface: `GET https://api.powerbi.com/v1.0/myorg/admin/tenantKeys`.
