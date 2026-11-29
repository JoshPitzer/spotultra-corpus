---
plane: Fabric
spotultra_id: "2"
operation_id: Tenants_ListCapacitiesTenantSettingsOverrides
capability: tenant-settings/delegated-overrides/list-capacities
method: GET
path: /v1/admin/capacities/delegatedTenantSettingOverrides
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 2 — Tenants_ListCapacitiesTenantSettingsOverrides

## Operation

GET `/v1/admin/capacities/delegatedTenantSettingOverrides` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This is a tenant-admin operation (its path starts with `/v1/admin/`): it returns the list of tenant setting overrides that apply at the capacity level, across every capacity in the tenant, in a single call. Fabric tenant settings can be delegated so that a capacity admin, rather than only the tenant admin, controls whether a given setting is enabled for that capacity; this operation surfaces every such capacity-level override tenant-wide, rather than requiring the caller to check one capacity at a time.

Each entry in the result identifies a capacity by its ID and lists the tenant settings that have been overridden for it, including whether the override is currently enabled and which security groups it's scoped to. The operation supports pagination for tenants with many capacities or overrides, returning up to 10,000 records per request with a continuation token for further pages.

## What it returns or changes

The response is a `CapacityTenantSettingOverrides` object whose `value` array holds one entry per capacity, each with the capacity's `id` and a `tenantSettings` array. Each tenant setting entry includes `settingName`, `title`, `enabled`, `canSpecifySecurityGroups`, `enabledSecurityGroups`, `excludedSecurityGroups`, `tenantSettingGroup`, `properties`, `delegateToWorkspace` (whether the setting can be further delegated to a workspace admin), and `delegatedFrom` (Tenant, Capacity, or Domain). The optional `continuationToken` query parameter requests the next page of results; when more records remain, the response includes `continuationToken` and `continuationUri`.

## Who can call it and at what scope

This is a tenant-admin operation: it returns overrides across every capacity in the tenant, not just capacities the caller owns or administers individually. The user must be a Fabric Service Administrator or authenticate using a service principal. The required delegated scopes are Tenant.Read.All or Tenant.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

Maximum 25 requests per minute. Pagination returns a maximum of 10,000 records per request, with a continuation token for further pages. A 429 response includes a `Retry-After` header.
