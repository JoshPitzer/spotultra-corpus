---
plane: PowerBI
spotultra_id: "56"
operation_id: Admin_RotatePowerBIEncryptionKey
capability: capacities/encryption-keys/rotate
method: POST
path: /v1.0/myorg/admin/tenantKeys/{tenantKeyId}/Default.Rotate
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 56 — Admin_RotatePowerBIEncryptionKey

## Commonly confused with

### PowerBI 54 — Admin_GetPowerBIEncryptionKeys

This operation rotates (replaces) an existing encryption key; Admin_GetPowerBIEncryptionKeys lists all encryption keys already registered for the tenant.

Choose PowerBI 54 when: you want to see the tenant's existing keys, including their current Key Vault identifiers, rather than change one.
Choose this operation when: you already know which existing tenant key to rotate and have its ID.

### PowerBI 55 — Admin_AddPowerBIEncryptionKey

This operation rotates (replaces) an existing encryption key; Admin_AddPowerBIEncryptionKey adds a new encryption key to the tenant.

Choose PowerBI 55 when: you need to register a key that doesn't yet exist in the tenant's key list.
Choose this operation when: the key already exists in the tenant and you need to change its underlying Key Vault reference.
