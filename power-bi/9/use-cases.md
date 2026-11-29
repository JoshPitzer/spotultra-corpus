---
plane: PowerBI
spotultra_id: "9"
operation_id: Admin_GetCapacitiesAsAdmin
capability: capacities/capacities/list-as-admin
method: GET
path: /v1.0/myorg/admin/capacities
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 9 — Admin_GetCapacitiesAsAdmin

## 1. Tenant-wide capacity governance review

A Fabric administrator wants a complete inventory of every capacity in the organization, including ones they don't personally administer, to review SKU allocation and state across the tenant. This admin route returns that full, tenant-wide list in one call.

## 2. Auditing capacity encryption keys

An administrator needs to confirm which encryption key each capacity in the tenant is using. Calling this operation with `$expand=tenantKey` returns each capacity's tenant key details inline, without a separate lookup per capacity.

## 3. Identifying capacity administrators across the tenant

A governance team wants to know who administers each capacity in the organization, not just capacities the caller manages. The `admins` field in each returned capacity gives that tenant-wide answer directly.
