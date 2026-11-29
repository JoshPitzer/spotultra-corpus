---
plane: PowerBI
spotultra_id: "42"
operation_id: Imports_GetImportsAsAdmin
capability: tenant-inventory-audit/tenant-audit-reads/list-imports
method: GET
path: /v1.0/myorg/admin/imports
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 42 — Imports_GetImportsAsAdmin

## Use this when

- You need to see every file or dataset import that has happened across the tenant, not just your own.
- You're investigating why a particular import failed and need to see its error details.
- You want to confirm which reports and datasets resulted from a specific import.
- You're auditing tenant-wide upload and publish activity over a period of time.
- You need to page through a large volume of import records using `$top` and `$skip`.
- You want to filter the tenant's import history down to imports matching a specific condition.
