---
plane: Fabric
spotultra_id: "622"
operation_id: Items_RevalidateCMK
capability: sql/sql-database/revalidate-cmk
method: POST
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/revalidateCMK
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 622 — Items_RevalidateCMK

## Use this when

- A database's customer-managed key was rotated in Azure Key Vault and you need to confirm the database still recognizes it as valid.
- Permissions on the key vault holding a database's encryption key were changed and you want to confirm the database can still use the key.
- You suspect a database's customer-managed key configuration may have a problem and want to re-check it.
- You want to confirm a database's encryption key is currently accessible and authorized before relying on it.
- You're troubleshooting an encryption-related issue on a SQL database and want a fresh validation of its key.
