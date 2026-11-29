---
plane: Fabric
spotultra_id: "4"
operation_id: Tenants_ListCapacityTenantSettingsOverridesByCapacityId
capability: tenant-settings/delegated-overrides/list-capacity
method: GET
path: /v1/admin/capacities/{capacityId}/delegatedTenantSettingOverrides
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 4 — Tenants_ListCapacityTenantSettingsOverridesByCapacityId

## Operation

GET `/v1/admin/capacities/{capacityId}/delegatedTenantSettingOverrides` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This is a tenant-admin operation (its path starts with `/v1/admin/`): given the ID of one capacity, it returns the tenant setting overrides that have been set at that capacity's level. Fabric tenant settings can be delegated so that a capacity admin, rather than only the tenant admin, controls whether a given setting is enabled for that capacity; this operation surfaces exactly which settings have been overridden for the single capacity identified in the request path.

The result is a flat list of the overridden settings for that one capacity, each showing whether it's enabled and which security groups it applies to. The listing supports pagination for capacities with a large number of overridden settings, returning a continuation token when more records remain.

## What it returns or changes

The response is a `CapacityTenantSettingsByCapacityIdResponse` object whose `value` array holds one entry per overridden tenant setting for the requested capacity. Each entry includes `settingName`, `title`, `enabled`, `canSpecifySecurityGroups`, `enabledSecurityGroups`, `excludedSecurityGroups`, `tenantSettingGroup`, `properties`, `delegateToWorkspace` (whether the setting can be further delegated to a workspace admin), and `delegatedFrom` (Tenant, Capacity, or Domain). The required `capacityId` path parameter selects which capacity to inspect; the optional `continuationToken` query parameter requests the next page of results.

## Who can call it and at what scope

This is a tenant-admin operation scoped to a single named capacity: the caller supplies the capacity's ID and receives that capacity's overrides, not a tenant-wide listing. The caller must be a Fabric administrator or authenticate using a service principal. The required delegated scopes are Tenant.Read.All or Tenant.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

Maximum 100 requests per minute. A 429 response includes a `Retry-After` header.
