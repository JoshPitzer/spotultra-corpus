---
plane: PowerBI
spotultra_id: "51"
operation_id: Reports_GetReportsAsAdmin
capability: tenant-inventory-audit/admin-reports/list
method: GET
path: /v1.0/myorg/admin/reports
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 51 — Reports_GetReportsAsAdmin

## 1. Building a tenant-wide report inventory

A tenant administrator needs a complete catalog of every report across the organization for a content governance initiative. Rather than calling a per-workspace report listing for each workspace, this operation returns every report in the tenant in a single call.

## 2. Finding stale reports across the organization

An administrator wants to identify reports that haven't been modified in a long time, regardless of which workspace they live in. Because each entry includes `modifiedDateTime` and `workspaceId`, the admin can scan the entire tenant for stale content and know exactly where each one lives.

## 3. Counting paginated versus Power BI reports tenant-wide

For a licensing assessment, an administrator needs to know how many paginated reports versus interactive Power BI reports exist across the whole tenant. This operation's `reportType` field, returned for every report in the organization, supports that tenant-wide count.
