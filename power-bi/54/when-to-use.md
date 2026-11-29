---
plane: PowerBI
spotultra_id: "54"
operation_id: Admin_GetPowerBIEncryptionKeys
capability: capacities/encryption-keys/list
method: GET
path: /v1.0/myorg/admin/tenantKeys
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 54 — Admin_GetPowerBIEncryptionKeys

## Use this when

- You're a Fabric administrator and want to see every encryption key currently registered for the tenant.
- You need to confirm which encryption key is set as the tenant's default before creating a new capacity.
- You're auditing Bring Your Own Key (BYOK) configuration across the organization.
- You want a key's Key Vault identifier so you can cross-reference it with Azure Key Vault directly.
- You need each key's creation and last-updated timestamps for a compliance review.
