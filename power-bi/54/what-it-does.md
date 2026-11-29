---
plane: PowerBI
spotultra_id: "54"
operation_id: Admin_GetPowerBIEncryptionKeys
capability: capacities/encryption-keys/list
method: GET
path: /v1.0/myorg/admin/tenantKeys
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 54 — Admin_GetPowerBIEncryptionKeys

## Operation

GET `/v1.0/myorg/admin/tenantKeys` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the encryption keys configured for the tenant. These are Bring Your Own Key (BYOK) encryption keys stored in Azure Key Vault that Fabric/Power BI capacities can use to encrypt their data; the response lists every key currently registered for the tenant, not the keys of one specific capacity.

## What it returns or changes

The response is a `TenantKeys` object with a `value` array of `TenantKey` items. Each item includes: `id` (the key's UUID), `name`, `keyVaultKeyIdentifier` (the URI that uniquely identifies the key in Azure Key Vault), `isDefault` (whether the key is the tenant's default key, which any newly created capacity inherits), `createdAt`, and `updatedAt`. The call takes no parameters and changes no tenant state.

## Who can call it and at what scope

This is a tenant-wide operation: it returns the encryption keys for the entire tenant, not keys scoped to one capacity or workspace. The caller must be a Fabric administrator, or authenticate using a service principal; delegated permissions are supported. It requires the delegated scope Tenant.Read.All or Tenant.ReadWrite.All (relevant only for a standard delegated admin access token; must not be present when authenticating via a service principal). When authenticating via a service principal, the app must not have any admin-consent-required Power BI permissions configured in the Azure portal.

## Limitations

Maximum 200 requests per hour.
