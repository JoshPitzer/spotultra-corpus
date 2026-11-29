---
plane: PowerBI
spotultra_id: "54"
operation_id: Admin_GetPowerBIEncryptionKeys
capability: capacities/encryption-keys/list
method: GET
path: /v1.0/myorg/admin/tenantKeys
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 54 — Admin_GetPowerBIEncryptionKeys

## Commonly confused with

### PowerBI 55 — Admin_AddPowerBIEncryptionKey

This operation lists all encryption keys already registered for the tenant; Admin_AddPowerBIEncryptionKey adds a new encryption key to the tenant.

Choose PowerBI 55 when: you need to register a brand-new encryption key for the tenant.
Choose this operation when: you want to see the encryption keys that already exist.

### PowerBI 56 — Admin_RotatePowerBIEncryptionKey

This operation lists all encryption keys already registered for the tenant; Admin_RotatePowerBIEncryptionKey rotates (replaces the underlying Key Vault reference of) an existing encryption key.

Choose PowerBI 56 when: you need to change the Key Vault reference of a key that already exists.
Choose this operation when: you want to see the encryption keys that already exist, including their current state, before deciding whether to rotate one.
