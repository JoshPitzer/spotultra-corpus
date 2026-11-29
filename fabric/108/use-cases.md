---
plane: Fabric
spotultra_id: "108"
operation_id: Tenants_ListWorkspacesTenantSettingsOverrides
capability: tenant-settings/delegated-overrides/list-workspaces
method: GET
path: /v1/admin/workspaces/delegatedTenantSettingOverrides
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 108 — Tenants_ListWorkspacesTenantSettingsOverrides

## 1. Auditing workspace-level policy drift across the tenant

A Fabric administrator wants to confirm that no workspace has quietly diverged from tenant-wide default settings. Listing every workspace's tenant setting overrides in one call gives the administrator a single view of exactly which workspaces have overridden which settings, without visiting each workspace individually.

## 2. Building a governance report on delegated workspace settings

A governance team needs a periodic report of how widely tenant settings have been delegated to workspace admins across the organization. This operation supplies the full list of workspace-level overrides, including which security groups each override applies to, as the raw data for that report.

## 3. Investigating inconsistent setting behavior across the tenant

Users report that a particular Fabric capability behaves differently depending on which workspace they're in. An administrator lists the tenant-wide workspace-level overrides for that setting to see which workspaces have overridden it and how, narrowing down the source of the inconsistency.
