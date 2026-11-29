---
plane: Fabric
spotultra_id: "105"
operation_id: Workspaces_ListWorkspaces
capability: tenant-inventory-audit/admin-workspaces/list
method: GET
path: /v1/admin/workspaces
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 105 — Workspaces_ListWorkspaces

## Spec source

`tools/sources/authoring/tenant-inventory-audit/actions/admin-workspaces.json` — the operation located by `"x-spotultra-spotultra-id": "105"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/tenant-inventory-audit/actions/admin-workspaces.json` (spec record)

Returns a list of workspaces. (`paths["/v1/admin/workspaces"]["get"].summary`)
This API is part of a Preview release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use. (`paths["/v1/admin/workspaces"]["get"].description`)
This API supports pagination. A maximum of 10,000 records can be returned per request. With the continuation token provided in the response, you can get the next 10,000 records. (`paths["/v1/admin/workspaces"]["get"].description`)
Permissions: The caller must be a Fabric administrator or authenticate using a service principal. (`paths["/v1/admin/workspaces"]["get"].description`)
Required Delegated Scopes: Tenant.Read.All or Tenant.ReadWrite.All. (`paths["/v1/admin/workspaces"]["get"].description`)
`capacityId` — the capacity ID of the workspace. (`paths["/v1/admin/workspaces"]["get"].parameters[1].description`)
`continuationToken` — continuation token, used to get the next items in the list. (`paths["/v1/admin/workspaces"]["get"].parameters[4].description`)
`encryptionStatus` — indicates the CMK encryption status of the workspace and is used to filter workspaces that match the specified status. (`paths["/v1/admin/workspaces"]["get"].parameters[5].description`)
`name` — the workspace name. (`paths["/v1/admin/workspaces"]["get"].parameters[2].description`)
`state` — the workspace state; supported states are active and deleted. (`paths["/v1/admin/workspaces"]["get"].parameters[3].description`)
`type` — the workspace type; supported types are personal, workspace, adminworkspace. (`paths["/v1/admin/workspaces"]["get"].parameters[0].description`)
`WorkspaceState` values: `Active` — "The workspace is active. Orphaned workspaces are displayed as active" (`definitions["admin.WorkspaceState"]["x-ms-enum"].values[0].description`); `Deleted` — "The workspace is deleted." (`definitions["admin.WorkspaceState"]["x-ms-enum"].values[1].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/admin/workspaces/list-workspaces

Limitations: Maximum 200 requests per hour. The `encryptionStatus` filter is applied only when the `include` parameter contains `encryption`.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/admin/workspaces`, with optional parameters `type`, `capacityId`, `name`, `state`, `continuationToken`, `encryptionStatus`, `include`.
`include` — specifies additional data to include for each workspace in the response; supported value: `encryption`.
Response `Workspaces` object contains `workspaces` (array of `Workspace`), plus `continuationToken` and `continuationUri` for the next result batch.
`Workspace` fields: `id`, `name`, `type`, `state`, `capacityId`, `domainId`, `tags`, `encryption`.
`Encryption` fields: `status`, `keyIdentifier`, `previousStatus`, `previousKeyIdentifier`.
Other status codes: common error codes include `BadRequest` — query parameters such as `workspaceType` or `workspaceState` aren't valid, and `InsufficientPrivileges` — the caller doesn't have permissions to call the API.

### https://learn.microsoft.com/en-us/rest/api/fabric/core/workspaces/list-workspaces

This is the Fabric core (non-admin) endpoint, `GET https://api.fabric.microsoft.com/v1/workspaces`.
Delegated scopes: either `Workspace.Read.All` or `Workspace.ReadWrite.All` is needed.
No Fabric-administrator permission is stated for this endpoint; it returns only the workspaces the calling principal can access, filterable by the principal's own role in each workspace via the `roles` parameter.
Consulted to confirm that this is a distinct, caller-scoped operation from the tenant-wide admin listing at `/v1/admin/workspaces`.

### https://learn.microsoft.com/en-us/rest/api/power-bi/groups/get-groups

Lists every workspace that the calling user can access.
This is the Power BI plane endpoint, `GET https://api.powerbi.com/v1.0/myorg/groups`.
Scope needed: `Workspace.Read.All` or `Workspace.ReadWrite.All`.
A service principal profile may call this endpoint, and no Fabric-administrator permission is listed for it.
Consulted to confirm that this is a distinct, caller-scoped, Power BI plane operation from the tenant-wide Fabric admin listing at `/v1/admin/workspaces`.
