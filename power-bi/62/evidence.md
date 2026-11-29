---
plane: PowerBI
spotultra_id: "62"
operation_id: WorkspaceInfo_GetModifiedWorkspaces
capability: tenant-inventory-audit/scanner/modified-workspaces
method: GET
path: /v1.0/myorg/admin/workspaces/modified
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 62 — WorkspaceInfo_GetModifiedWorkspaces

## Spec source

`tools/sources/authoring/tenant-inventory-audit/actions/scanner.json` — the operation located by `"x-spotultra-spotultra-id": "62"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/tenant-inventory-audit/actions/scanner.json` (spec record)

Gets a list of workspace IDs in the organization. (`paths["/v1.0/myorg/admin/workspaces/modified"]["get"].summary`)
Permissions: the user must be a Fabric administrator or authenticate using a service principal. When running under service principal authentication, an app must not have any admin-consent required permissions for Power BI set on it in the Azure portal. (`paths["/v1.0/myorg/admin/workspaces/modified"]["get"].description`)
Limitations: maximum 30 requests per hour. (`paths["/v1.0/myorg/admin/workspaces/modified"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/workspace-info-get-modified-workspaces

If the optional `modifiedSince` parameter is set to a date-time, only the IDs of workspaces that changed after that date-time are returned. If `modifiedSince` isn't used, the IDs of all workspaces in the organization are returned. The date-time specified by `modifiedSince` must be in the range of 30 minutes (to allow workspace changes to take effect) to 30 days prior to the current time.
Required Scope: Tenant.Read.All or Tenant.ReadWrite.All, relevant only when authenticating via a standard delegated admin access token, and must not be present when authentication via a service principal is used.
Optional parameters: `excludePersonalWorkspaces` (whether to exclude personal workspaces) and `excludeInActiveWorkspaces` (whether to exclude inactive workspaces).
Response: an array of `ModifiedWorkspace` objects, each with only an `id` field — the sample response is a plain top-level array whose entries carry only the always-present `id` (uuid), confirming the response is workspace IDs only, with no other workspace metadata.

### https://learn.microsoft.com/en-us/rest/api/power-bi/groups/get-groups

Independent confirmation of the sibling relationship noted below: the Power BI operation Groups - Get Groups is scoped to the calling user, its result limited to workspaces open to that user rather than every workspace in the tenant.

### https://learn.microsoft.com/en-us/rest/api/fabric/core/workspaces/list-workspaces

Independent confirmation of the sibling relationship noted below: the Fabric operation Workspaces - List Workspaces is likewise scoped to the calling principal, its result limited to workspaces open to that principal rather than every workspace in the tenant.
