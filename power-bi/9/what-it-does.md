---
plane: PowerBI
spotultra_id: "9"
operation_id: Admin_GetCapacitiesAsAdmin
capability: capacities/capacities/list-as-admin
method: GET
path: /v1.0/myorg/admin/capacities
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 9 — Admin_GetCapacitiesAsAdmin

## Operation

GET `/v1.0/myorg/admin/capacities` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns a list of capacities for the entire organization, called as a Fabric administrator. Unlike the caller-scoped capacity listings, this admin route surfaces every capacity in the tenant regardless of whether the caller personally administers or contributes to each one. An optional `$expand` query parameter can expand related entities inline — the documentation's example shows expanding the `tenantKey` field so each capacity's encryption key details are included directly in the response rather than requiring a separate lookup.

## What it returns or changes

The response is a `Capacities` object with a `value` array of `Capacity` items. Each item includes: `id`, `displayName`, `admins` (an array of the capacity's administrators), `sku`, `state`, `region`, `capacityUserAccessRight` (the caller's own access right on that capacity), and — on this admin route specifically — `tenantKeyId` and, when `$expand=tenantKey` is used, the full `tenantKey` object (`id`, `name`, `keyVaultKeyIdentifier`, `isDefault`, `createdAt`, `updatedAt`). The `$expand` parameter is the only input and changes nothing about tenant state; it only changes what's included in the response.

When the service supplies `azureResourceId`, it identifies the capacity’s Azure resource. This optional string is separate from the Power BI capacity `id` and can be absent on individual rows.

A capacity can also include an optional `users` array. An empty array alone does not establish that nobody has access. For an access inventory, the separate admin operation PowerBI 16 (`Capacities_GetCapacityUsersAsAdmin`) lists the users of one capacity.

## Who can call it and at what scope

This is a tenant-wide operation: it lists capacities across the organization, not merely the ones the caller administers or contributes to. The caller must be a Fabric administrator, or authenticate using a service principal; delegated permissions are supported. It requires the delegated scope Tenant.Read.All or Tenant.ReadWrite.All (relevant only for a standard delegated admin access token; the scope must not be present when authenticating via a service principal). When authenticating via a service principal, the app must not have any admin-consent-required Power BI permissions configured in the Azure portal.

## Limitations

Maximum 200 requests per hour.
