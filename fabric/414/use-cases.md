---
plane: Fabric
spotultra_id: "414"
operation_id: Items_UpdateLakehouse
capability: lakehouse/lakehouse/update
method: PATCH
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 414 — Items_UpdateLakehouse

## 1. Renaming a lakehouse to match a naming convention

A workspace owner is standardizing item names across the workspace and a lakehouse's current name doesn't fit the new pattern. Updating the lakehouse's display name changes it in place without disturbing the lakehouse's data or its OneLake paths.

## 2. Documenting a lakehouse's purpose after the fact

A lakehouse was created quickly without a description, and now new team members are unsure what it's for. Updating the lakehouse's description adds that context so anyone browsing the workspace understands its role.

## 3. Correcting a typo in a lakehouse's name

Someone notices a lakehouse was created with a misspelled display name. Updating just the `displayName` field fixes the typo immediately, without needing to recreate the lakehouse or migrate any data.
