---
plane: PowerBI
spotultra_id: "23"
operation_id: Dataflows_ExportDataflowAsAdmin
capability: tenant-inventory-audit/admin-dataflows/export
method: GET
path: /v1.0/myorg/admin/dataflows/{dataflowId}/export
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 23 — Dataflows_ExportDataflowAsAdmin

## Operation

GET `/v1.0/myorg/admin/dataflows/{dataflowId}/export` — PowerBI plane, `api.powerbi.com`.

## What it does

This is a tenant-admin operation under `/admin/` that exports the full definition of one specific dataflow, identified by its dataflow ID in the path, to a JSON file. It works for any dataflow in the tenant, not only dataflows the caller personally owns or has been granted access to.

## What it returns or changes

This is a read-only call; it changes no tenant state and takes no optional parameters beyond the dataflow ID in the path. The 200 OK response returns the exported dataflow definition as a JSON file, rather than a structured JSON object of individually named fields.

## Who can call it and at what scope

This is a tenant-admin operation: it can be called against any dataflow in the tenant, and the caller's authority to export its definition comes from their administrator role rather than from personal access to the dataflow. The caller must be a Fabric administrator or authenticate using a service principal; delegated permissions are supported. When authenticating with a standard delegated admin access token, the caller needs the delegated scope Tenant.Read.All or Tenant.ReadWrite.All; that scope must not be present when authenticating via a service principal, and any service principal used must not have admin-consent-required Power BI permissions configured in the Azure portal.

## Limitations

Maximum 200 requests per hour.
