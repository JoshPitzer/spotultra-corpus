---
plane: Fabric
spotultra_id: "5"
operation_id: Tenants_DeleteCapacityTenantSettingOverride
capability: tenant-settings/delegated-overrides/delete-capacity-override
method: DELETE
path: /v1/admin/capacities/{capacityId}/delegatedTenantSettingOverrides/{tenantSettingName}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 5 — Tenants_DeleteCapacityTenantSettingOverride

## Operation

DELETE `/v1/admin/capacities/{capacityId}/delegatedTenantSettingOverrides/{tenantSettingName}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This is a tenant-admin operation (its path starts with `/v1/admin/`): it removes a named tenant setting override from a single, specified capacity. Fabric tenant settings can be delegated so a capacity admin controls a setting independently of the tenant-wide default; this operation deletes that capacity-level override entirely, identified by the capacity's ID and the tenant setting's name given in the request path.

Because this is a write operation, it changes tenant state: after the call succeeds, the named setting no longer has an override recorded for that capacity, and the capacity reverts to whatever the setting's effective value is without that override in place.

## What it returns or changes

The request takes two required path parameters: `capacityId` (a UUID identifying the capacity) and `tenantSettingName` (the name of the overridden setting to remove). A successful call returns a 200 OK response with no response body — the operation deletes the override for that setting on that capacity. There's no way to undo the deletion through this operation; a new override must be created separately if the prior state needs to be restored.

## Who can call it and at what scope

This is a tenant-admin operation scoped to a single named capacity: the caller identifies the capacity and setting to affect, and the change applies only to that capacity's override, not tenant-wide. The caller must be a Fabric administrator or authenticate using a service principal. The required delegated scope is Tenant.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

Maximum 25 requests per minute. A 429 response includes a `Retry-After` header.
