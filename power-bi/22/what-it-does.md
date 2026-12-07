---
plane: PowerBI
spotultra_id: "22"
operation_id: Dataflows_GetDataflowDatasourcesAsAdmin
capability: tenant-inventory-audit/admin-dataflows/datasources
method: GET
path: /v1.0/myorg/admin/dataflows/{dataflowId}/datasources
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 22 — Dataflows_GetDataflowDatasourcesAsAdmin

## Operation

GET `/v1.0/myorg/admin/dataflows/{dataflowId}/datasources` — PowerBI plane, `api.powerbi.com`.

## What it does

This is a tenant-admin operation under `/admin/` that returns the list of data sources used by one specific dataflow, identified by its dataflow ID in the path. It works for any dataflow in the tenant, not only dataflows the caller personally owns or has been granted access to. Deleted data sources still appear in the response, and the list may include both cloud sources and sources reached through an on-premises data gateway. Microsoft documents these fields as deprecated: `value[].name`, `value[].connectionString` in the response (marked deprecated and available only for DirectQuery).

## What it returns or changes

This is a read-only call; it changes no tenant state and takes no optional parameters beyond the dataflow ID in the path. The response is an OData-wrapped array (`Datasources`) of `Datasource` entries. Each entry reports the `datasourceType`, `connectionDetails` (such as server and database), the bound `gatewayId` (empty when the source is not bound to a gateway; for a gateway cluster this refers to the primary gateway), and the bound `datasourceId` (also empty when not bound to a gateway). The deprecated `name` and `connectionString` fields are available only for DirectQuery sources.

## Who can call it and at what scope

This is a tenant-admin operation: it can be called against any dataflow in the tenant, and the caller's authority to see its data sources comes from their administrator role rather than from personal access to the dataflow. The caller must be a Fabric administrator or authenticate using a service principal; delegated permissions are supported. When authenticating with a standard delegated admin access token, the caller needs the delegated scope Tenant.Read.All or Tenant.ReadWrite.All; that scope must not be present when authenticating via a service principal, and any service principal used must not have admin-consent-required Power BI permissions configured in the Azure portal.

## Limitations

None stated.
