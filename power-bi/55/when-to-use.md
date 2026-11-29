---
plane: PowerBI
spotultra_id: "55"
operation_id: Admin_AddPowerBIEncryptionKey
capability: capacities/encryption-keys/add
method: POST
path: /v1.0/myorg/admin/tenantKeys
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 55 — Admin_AddPowerBIEncryptionKey

## Use this when

- You need to register a new Bring Your Own Key (BYOK) encryption key for the tenant, pointing to a key already created in Azure Key Vault.
- You want the new key to become the tenant's default, so newly created capacities inherit it automatically.
- You have inactivated capacities and want to activate them using this newly added key.
- You're setting up encryption-at-rest with a customer-managed key for the first time for the organization.
- You need to add an additional encryption key alongside ones already registered, without disturbing the existing keys.
