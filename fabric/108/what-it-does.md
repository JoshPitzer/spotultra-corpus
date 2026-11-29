---
plane: Fabric
spotultra_id: "108"
operation_id: Tenants_ListWorkspacesTenantSettingsOverrides
capability: tenant-settings/delegated-overrides/list-workspaces
method: GET
path: /v1/admin/workspaces/delegatedTenantSettingOverrides
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 108 — Tenants_ListWorkspacesTenantSettingsOverrides

## Operation

GET `/v1/admin/workspaces/delegatedTenantSettingOverrides` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This is a tenant-admin operation (its path starts with `/v1/admin/`): it returns the list of tenant setting overrides that apply at the workspace level, across every workspace in the tenant, in a single call. Fabric tenant settings can be delegated so that a workspace admin, rather than only the tenant admin, controls whether a given setting is enabled for that workspace; this operation surfaces every such workspace-level override tenant-wide, rather than requiring the caller to check one workspace at a time.

Each entry in the result identifies a workspace by its ID and lists the tenant settings that have been overridden for it, including whether the override is currently enabled and which security groups it's scoped to. The operation supports pagination for tenants with many workspaces or overrides, returning up to 10,000 records per request with a continuation token for further pages.

## What it returns or changes

The response is a `WorkspaceTenantSettingOverrides` object whose `value` array holds one entry per workspace, each with the workspace's `id` (a UUID) and a `tenantSettings` array. Each tenant setting entry includes `settingName`, `title`, `enabled`, `canSpecifySecurityGroups`, `enabledSecurityGroups`, `excludedSecurityGroups`, `tenantSettingGroup`, `properties`, and `delegatedFrom` (Tenant, Capacity, or Domain). The optional `continuationToken` query parameter requests the next page of results; when more records remain, the response includes `continuationToken` and `continuationUri`.

## Who can call it and at what scope

This is a tenant-admin operation: it returns overrides across every workspace in the tenant, not just a workspace the caller administers individually. The user must be a Fabric Service Administrator or authenticate using a service principal. The required delegated scopes are Tenant.Read.All or Tenant.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

Maximum 25 requests per minute. Pagination returns a maximum of 10,000 records per request, with a continuation token for further pages. A 429 response includes a `Retry-After` header.
