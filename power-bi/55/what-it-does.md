---
plane: PowerBI
spotultra_id: "55"
operation_id: Admin_AddPowerBIEncryptionKey
capability: capacities/encryption-keys/add
method: POST
path: /v1.0/myorg/admin/tenantKeys
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 55 — Admin_AddPowerBIEncryptionKey

## Operation

POST `/v1.0/myorg/admin/tenantKeys` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation adds a new encryption key for Power BI workspaces assigned to a capacity. The caller supplies a name, the Azure Key Vault identifier for the key, whether it should be the tenant's default key, and whether to activate any inactivated capacities to use it. This registers a new Bring Your Own Key (BYOK) entry for the tenant; it does not rotate or replace an existing key.

## What it returns or changes

This is a write operation. The request body (`TenantKeyCreationRequest`) accepts: `name` (the key's name), `keyVaultKeyIdentifier` (the URI uniquely identifying the key in Azure Key Vault), `isDefault` (whether this becomes the tenant's default key, inherited by any newly created capacity), and `activate` (whether to activate any inactivated capacities and use this key for their encryption). On success, it returns the newly created `TenantKey` object, including its assigned `id`, `createdAt`, and `updatedAt`.

## Who can call it and at what scope

The effect is tenant-wide: the new key is registered at the tenant level, and if marked default, it becomes the key any newly created capacity inherits. The user must be a Fabric administrator. It requires the delegated scope Tenant.Read.All or Tenant.ReadWrite.All.

## Limitations

Maximum 600 requests per hour.
