---
plane: PowerBI
spotultra_id: "55"
operation_id: Admin_AddPowerBIEncryptionKey
capability: capacities/encryption-keys/add
method: POST
path: /v1.0/myorg/admin/tenantKeys
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 55 — Admin_AddPowerBIEncryptionKey

## Commonly confused with

### PowerBI 54 — Admin_GetPowerBIEncryptionKeys

This operation adds a new encryption key to the tenant; Admin_GetPowerBIEncryptionKeys lists all encryption keys already registered for the tenant.

Choose PowerBI 54 when: you want to see the encryption keys that already exist rather than add a new one.
Choose this operation when: you need to register a brand-new encryption key for the tenant.

### PowerBI 56 — Admin_RotatePowerBIEncryptionKey

This operation adds a new encryption key to the tenant; Admin_RotatePowerBIEncryptionKey rotates (replaces the Key Vault reference of) an existing encryption key already registered.

Choose PowerBI 56 when: you need to change the underlying Key Vault reference of a key that already exists, rather than register a new key.
Choose this operation when: you need to add a key that doesn't yet exist in the tenant's key list.
