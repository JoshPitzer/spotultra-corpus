---
plane: PowerBI
spotultra_id: "56"
operation_id: Admin_RotatePowerBIEncryptionKey
capability: capacities/encryption-keys/rotate
method: POST
path: /v1.0/myorg/admin/tenantKeys/{tenantKeyId}/Default.Rotate
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 56 — Admin_RotatePowerBIEncryptionKey

## Use this when

- You need to replace the Azure Key Vault reference behind an existing tenant encryption key, without registering a brand-new key.
- Your organization's key rotation policy requires periodically pointing an existing tenant key at a new Key Vault key version or key.
- A Key Vault key is being retired or replaced and every capacity using the corresponding tenant key needs to pick up the new reference.
- You need to update encryption for all capacities relying on a specific tenant key ID, in one call.
- You're responding to a security requirement to rotate customer-managed encryption keys for compliance.
