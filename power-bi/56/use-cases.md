---
plane: PowerBI
spotultra_id: "56"
operation_id: Admin_RotatePowerBIEncryptionKey
capability: capacities/encryption-keys/rotate
method: POST
path: /v1.0/myorg/admin/tenantKeys/{tenantKeyId}/Default.Rotate
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 56 — Admin_RotatePowerBIEncryptionKey

## 1. Scheduled key rotation for compliance

An organization's security policy requires rotating customer-managed encryption keys on a regular cadence. A Fabric administrator generates a new key version in Azure Key Vault, then calls this operation with the existing tenant key's ID to point it at the new Key Vault reference.

## 2. Responding to a compromised or retiring Key Vault key

A Key Vault key backing tenant encryption is being retired. An administrator rotates the corresponding tenant key to a newly created Key Vault key so every capacity using it picks up the replacement without re-registering a new tenant key.

## 3. Updating encryption after a Key Vault migration

An organization moves its keys to a new Azure Key Vault instance. An administrator rotates each existing tenant key to reference the new vault's key identifier, keeping the same tenant key ID and history.
