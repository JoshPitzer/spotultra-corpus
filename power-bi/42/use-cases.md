---
plane: PowerBI
spotultra_id: "42"
operation_id: Imports_GetImportsAsAdmin
capability: tenant-inventory-audit/tenant-audit-reads/list-imports
method: GET
path: /v1.0/myorg/admin/imports
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 42 — Imports_GetImportsAsAdmin

## 1. Diagnosing a failed import

A tenant admin is told that someone's file upload failed to publish. They list the organization's imports and inspect the failed entry's `error` field to see the failure code and details.

## 2. Auditing tenant-wide upload activity

A tenant admin wants a picture of how much publishing activity is happening across the organization over the past period. They list all imports for the tenant, using `$top` and `$skip` to page through the full history.

## 3. Tracing a report back to its import

A tenant admin needs to know which import produced a particular report and dataset. They list the tenant's imports and match the report and dataset entries to find the originating import record.
