---
plane: PowerBI
spotultra_id: "56"
operation_id: Admin_RotatePowerBIEncryptionKey
capability: capacities/encryption-keys/rotate
method: POST
path: /v1.0/myorg/admin/tenantKeys/{tenantKeyId}/Default.Rotate
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 56 — Admin_RotatePowerBIEncryptionKey

## Operation

POST `/v1.0/myorg/admin/tenantKeys/{tenantKeyId}/Default.Rotate` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation rotates the encryption key used for Power BI workspaces assigned to a capacity. Given an existing tenant key's ID, it replaces that key's underlying Azure Key Vault reference with a new one supplied in the request body — the same tenant key record is updated to point at a new Key Vault key identifier, rather than a new key record being created.

## What it returns or changes

This is a write operation. It requires the path parameter `tenantKeyId` (the UUID of the existing tenant key to rotate) and a request body (`TenantKeyRotationRequest`) containing `keyVaultKeyIdentifier` — the URI that uniquely specifies the new encryption key in Azure Key Vault. On success, it returns the updated `TenantKey` object, reflecting the new `keyVaultKeyIdentifier` and an updated `updatedAt` timestamp.

## Who can call it and at what scope

The effect is tenant-wide: rotating a tenant key changes the encryption key backing every capacity that uses that tenant key across the organization. The user must be a Fabric administrator. It requires the delegated scope Tenant.Read.All or Tenant.ReadWrite.All.

## Limitations

Maximum 600 requests per hour.
