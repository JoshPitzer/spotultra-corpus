---
plane: PowerBI
spotultra_id: "54"
operation_id: Admin_GetPowerBIEncryptionKeys
capability: capacities/encryption-keys/list
method: GET
path: /v1.0/myorg/admin/tenantKeys
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 54 — Admin_GetPowerBIEncryptionKeys

## 1. Confirming the tenant's default encryption key

A Fabric administrator wants to know which encryption key is currently set as the tenant's default before provisioning a new capacity. This operation lists every tenant key along with its `isDefault` flag, answering that directly.

## 2. Compliance audit of BYOK configuration

A security team needs to document every encryption key registered for the tenant, including when each was created and last updated, for a compliance review. This operation returns that full inventory in one call.

## 3. Cross-referencing a key with Azure Key Vault

An administrator troubleshooting an encryption issue needs a tenant key's exact Key Vault identifier to look it up directly in Azure Key Vault. This operation's response includes `keyVaultKeyIdentifier` for each key.
