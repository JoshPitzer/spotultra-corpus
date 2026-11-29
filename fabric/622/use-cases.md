---
plane: Fabric
spotultra_id: "622"
operation_id: Items_RevalidateCMK
capability: sql/sql-database/revalidate-cmk
method: POST
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/revalidateCMK
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 622 — Items_RevalidateCMK

## 1. Confirming a key still works after rotation

A security team rotated the Azure Key Vault key used to encrypt a SQL database. Revalidating the CMK checks that the database can still access and use the new key configuration as expected.

## 2. Checking a key after a key vault permissions change

An administrator changed access policies on the key vault holding a database's encryption key and wants to confirm the database wasn't accidentally locked out. Revalidating the CMK confirms whether the key is still accessible and authorized.

## 3. Troubleshooting a suspected encryption issue

A database appears to be having an encryption-related problem, and someone wants to rule out an invalid or inaccessible customer-managed key as the cause. Revalidating the CMK triggers a fresh check of the key's status for that database.
