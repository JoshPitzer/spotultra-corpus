---
plane: Fabric
spotultra_id: "45"
operation_id: Tenants_ListDomainsTenantSettingsOverrides
capability: tenant-settings/delegated-overrides/list-domains
method: GET
path: /v1/admin/domains/delegatedTenantSettingOverrides
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 45 — Tenants_ListDomainsTenantSettingsOverrides

## Use this when

- As a Fabric administrator, you need to see every tenant setting that's been overridden at the domain level, across all domains in the tenant, in one call.
- You're auditing which business domains have diverged from the tenant's default settings.
- You want to build a governance report of domain-level setting overrides without querying each domain one at a time.
- You need to identify which domains have a particular setting delegated further to their workspace admins.
- Before changing a tenant-wide policy, you want to see how widely that setting has already been overridden at the domain scope.
- A service principal running an automated compliance scan needs to enumerate domain-level tenant setting overrides tenant-wide.
