---
plane: PowerBI
spotultra_id: "38"
operation_id: Groups_GetUnusedArtifactsAsAdmin
capability: tenant-inventory-audit/admin-groups/unused-artifacts
method: GET
path: /v1.0/myorg/admin/groups/{groupId}/unused
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 38 — Groups_GetUnusedArtifactsAsAdmin

## Spec source

`tools/sources/authoring/tenant-inventory-audit/actions/admin-groups.json` — the operation located by `"x-spotultra-spotultra-id": "38"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/tenant-inventory-audit/actions/admin-groups.json` (spec record)

Returns a list of datasets, reports, and dashboards that have not been used within 30 days for the specified workspace. "This is a preview API call." (`paths["/v1.0/myorg/admin/groups/{groupId}/unused"]["get"].summary`)
Permissions: the user must be a Fabric administrator or authenticate using a service principal; delegated permissions are supported. (`paths["/v1.0/myorg/admin/groups/{groupId}/unused"]["get"].description`)
Required Scope: Tenant.Read.All or Tenant.ReadWrite.All. (`paths["/v1.0/myorg/admin/groups/{groupId}/unused"]["get"].description`)
Limitations: maximum 200 requests per hour. (`paths["/v1.0/myorg/admin/groups/{groupId}/unused"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/groups-get-unused-artifacts-as-admin

The `groupId` path parameter (a UUID) identifies the workspace whose unused items are requested; the optional `continuationToken` query parameter retrieves the next chunk of the result set.
The response (`UnusedArtifactsResponse`) contains `unusedArtifactEntities` (each with `artifactId`, `displayName`, `artifactType`, and optionally `artifactSizeInMB`, `createdDateTime`, `lastAccessedDateTime`), plus `continuationUri` and `continuationToken` for paging.
