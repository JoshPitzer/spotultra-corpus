---
plane: Fabric
spotultra_id: "98"
operation_id: Tenants_ListTenantSettings
capability: tenant-settings/tenant-settings/list
method: GET
path: /v1/admin/tenantsettings
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 98 — Tenants_ListTenantSettings

## 1. Confirming a feature is enabled before announcing it

A tenant admin plans to tell staff that a new Fabric capability, such as Datamart creation, is now available. Before sending the announcement, they pull the full list of tenant settings to confirm the setting is actually enabled and to see whether it has been scoped to specific security groups rather than the whole organization.

## 2. Auditing tenant configuration

A tenant admin is documenting the organization's current Fabric configuration for a compliance review. They retrieve the complete list of tenant settings, including each setting's enabled state, its group, and which security groups are included or excluded, to produce an accurate record of what is currently in effect.

## 3. Checking current values before changing a setting

A tenant admin is about to update a tenant setting and wants to know its existing configuration first, including its delegation flags and any security-group scoping, so they don't overwrite values they intended to keep. They list the tenant settings to find the current state of the setting before making the change.
