---
plane: Fabric
spotultra_id: "862"
operation_id: OneLakeDataAccessSecurity_GetPrincipalAccessRecords
capability: user-access/item-data-access-roles/get-principal-access-records
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/principalDataAccessRecords
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 862 — OneLakeDataAccessSecurity_GetPrincipalAccessRecords

## Use this when

- I want to know exactly what one user, group or service principal can read in a lakehouse after all OneLake data access roles are combined.
- I want to check my own effective access to an item's tables or files.
- A user reports they cannot see a table and I want to see whether a role denies it or a row or column constraint hides data.
- I want to detect when a principal's effective access changes, using the ETag.
