---
plane: Fabric
spotultra_id: "45"
operation_id: Tenants_ListDomainsTenantSettingsOverrides
capability: tenant-settings/delegated-overrides/list-domains
method: GET
path: /v1/admin/domains/delegatedTenantSettingOverrides
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 45 — Tenants_ListDomainsTenantSettingsOverrides

## 1. Auditing domain-level policy drift across the tenant

A Fabric administrator wants to confirm that no business domain has quietly diverged from tenant-wide default settings. Listing every domain's tenant setting overrides in one call gives the administrator a single view of which domains have overridden which settings, without visiting each domain individually.

## 2. Building a governance report on delegated domain settings

A governance team needs a periodic report of how widely tenant settings have been delegated to domain admins across the organization. This operation supplies the full list of domain-level overrides, including which security groups each override applies to, as the raw data for that report.

## 3. Assessing the reach of a security group before removing it

Before removing or renaming a security group used in tenant setting delegation, an administrator wants to know how many domains reference it in an override. Retrieving the tenant-wide list of domain overrides lets the administrator check every domain's `enabledSecurityGroups` and `excludedSecurityGroups` for that group in one pass.
