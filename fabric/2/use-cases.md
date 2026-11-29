---
plane: Fabric
spotultra_id: "2"
operation_id: Tenants_ListCapacitiesTenantSettingsOverrides
capability: tenant-settings/delegated-overrides/list-capacities
method: GET
path: /v1/admin/capacities/delegatedTenantSettingOverrides
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 2 — Tenants_ListCapacitiesTenantSettingsOverrides

## 1. Auditing capacity-level policy drift across the tenant

A Fabric administrator wants to confirm that no capacity has quietly diverged from tenant-wide default settings. Listing every capacity's tenant setting overrides in one call gives the administrator a single view of exactly which capacities have overridden which settings, without visiting each capacity individually.

## 2. Building a governance report on delegated capacity settings

A governance team needs a periodic report of how widely tenant settings have been delegated to capacity admins across the organization. This operation supplies the full list of capacity-level overrides, including which security groups each override applies to, as the raw data for that report.

## 3. Assessing the reach of a security group before removing it

Before removing or renaming a security group used in tenant setting delegation, an administrator wants to know how many capacities reference it in an override. Retrieving the tenant-wide list of capacity overrides lets the administrator check every capacity's `enabledSecurityGroups` and `excludedSecurityGroups` for that group in one pass.
