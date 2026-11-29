---
plane: Fabric
spotultra_id: "6"
operation_id: Tenants_UpdateCapacityTenantSettingOverride
capability: tenant-settings/delegated-overrides/update-capacity-override
method: POST
path: /v1/admin/capacities/{capacityId}/delegatedTenantSettingOverrides/{tenantSettingName}/update
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 6 — Tenants_UpdateCapacityTenantSettingOverride

## Operation

POST `/v1/admin/capacities/{capacityId}/delegatedTenantSettingOverrides/{tenantSettingName}/update` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This is a tenant-admin operation (its path starts with `/v1/admin/`): it changes the value of a named tenant setting override on a single, specified capacity. Fabric tenant settings can be delegated so a capacity admin controls a setting independently of the tenant-wide default; this operation sets or revises that capacity-level override's enabled state, its security-group scoping, and whether the setting can be delegated further down to workspace admins.

Because this is a write operation, it changes tenant state: it doesn't just record a preference — it takes effect for the identified capacity as soon as the call succeeds, replacing whatever override previously existed for that setting on that capacity (or creating one if none existed before).

## What it returns or changes

The request identifies the target with two required path parameters — `capacityId` (a UUID) and `tenantSettingName` (the setting's name) — and a required request body. The body's `enabled` field (boolean, required) sets whether the setting is enabled or disabled for the capacity. Optional body fields let the caller set `delegateToWorkspace` (whether a workspace admin can further override the setting), plus `enabledSecurityGroups` and `excludedSecurityGroups` to scope which security groups the override applies to. On success, the response returns an `overrides` array of the updated `CapacityTenantSetting` entries for that capacity, reflecting the new `enabled`, `delegateToWorkspace`, and security-group values.

## Who can call it and at what scope

This is a tenant-admin operation scoped to a single named capacity: the caller identifies the capacity and setting to change, and the effect applies only to that capacity's override, not tenant-wide. The caller must be a Fabric administrator or authenticate using a service principal. The required delegated scope is Tenant.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

Maximum 25 requests per minute. A 429 response includes a `Retry-After` header.
