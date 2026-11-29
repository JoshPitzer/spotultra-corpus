---
plane: PowerBI
spotultra_id: "55"
operation_id: Admin_AddPowerBIEncryptionKey
capability: capacities/encryption-keys/add
method: POST
path: /v1.0/myorg/admin/tenantKeys
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 55 — Admin_AddPowerBIEncryptionKey

## 1. Onboarding customer-managed encryption for the first time

An organization wants to start using Bring Your Own Key (BYOK) encryption. A Fabric administrator creates a key in Azure Key Vault, then calls this operation to register it as the tenant's default key so new capacities inherit it.

## 2. Adding a secondary encryption key

A Fabric administrator needs to register an additional encryption key for the tenant, alongside an existing default key, without changing which key is currently default. This operation adds the new key with `isDefault` set to false.

## 3. Reactivating inactivated capacities with a new key

An administrator has capacities that were left inactive and wants to bring them online using a newly registered key. Setting `activate` to true when adding the key activates those inactivated capacities and applies this key to their encryption.
