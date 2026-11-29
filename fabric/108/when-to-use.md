---
plane: Fabric
spotultra_id: "108"
operation_id: Tenants_ListWorkspacesTenantSettingsOverrides
capability: tenant-settings/delegated-overrides/list-workspaces
method: GET
path: /v1/admin/workspaces/delegatedTenantSettingOverrides
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 108 — Tenants_ListWorkspacesTenantSettingsOverrides

## Use this when

- As a Fabric administrator, you need to see every tenant setting that's been overridden at the workspace level, across all workspaces in the tenant, in one call.
- You're auditing which workspaces have diverged from the tenant's default settings.
- You want to build a governance report of workspace-level setting overrides without querying each workspace one at a time.
- You're investigating why a particular setting behaves inconsistently across the tenant and want to see which workspaces have overridden it.
- Before changing a tenant-wide policy, you want to see how widely that setting has already been overridden at the workspace scope.
- A service principal running an automated compliance scan needs to enumerate workspace-level tenant setting overrides tenant-wide.
