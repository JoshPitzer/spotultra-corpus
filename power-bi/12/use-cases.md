---
plane: PowerBI
spotultra_id: "12"
operation_id: Admin_GetRefreshables
capability: capacities/refreshables/list
method: GET
path: /v1.0/myorg/admin/capacities/refreshables
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 12 — Admin_GetRefreshables

## 1. Tenant-wide refresh health audit

As a Fabric administrator, you want a single report of every dataset refresh across the organization, without visiting each capacity individually. Calling this operation with a `$top` value returns refresh counts, failures, and durations for every refreshable in the tenant in one request.

## 2. Finding organization-wide refresh failures

You suspect refresh failures are increasing across the company and want to filter for datasets with unusually long average refresh durations. Using `$filter` with this tenant-wide administrator endpoint surfaces problem datasets regardless of which capacity they live in.

## 3. Building a company-wide refresh monitoring dashboard

You're building an internal dashboard that reports refresh reliability trends across the entire Power BI tenant, including which capacity and workspace each dataset lives in. Calling this operation with `$expand=capacity,group` keeps the dashboard populated with that context without extra lookups.
