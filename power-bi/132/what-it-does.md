---
plane: PowerBI
spotultra_id: "132"
operation_id: Groups_GetGroups
capability: workspaces-folders/workspaces/list
method: GET
path: /v1.0/myorg/groups
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 132 — Groups_GetGroups

## Operation

GET `/v1.0/myorg/groups` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the list of Power BI workspaces (called "groups" in this API's terminology) that the calling user has access to. It is the Power BI REST API's caller-scoped workspace listing, called against the Power BI service endpoint rather than the Fabric endpoint.

The result set can be narrowed with an OData `$filter` expression against workspace properties such as name, and it can be paged manually with `$top` (return only the first n results) and `$skip` (skip the first n results).

The operation can be called on behalf of a signed-in user or, per Microsoft's documentation, by a service principal profile.

## What it returns or changes

Each returned workspace ("group") includes its id, name, whether it is read-only, and whether it is assigned to a dedicated capacity. When the workspace is on a dedicated capacity, the entry can also include the capacity id, the dataflow storage account id, and the default dataset storage format (Small or Large). The `$filter`, `$top`, and `$skip` parameters change which and how many workspaces are included in the response, not the fields returned per workspace.

## Who can call it and at what scope

Results are scoped to the calling user: only the workspaces that user has access to are returned, not every workspace in the tenant. The caller needs the scope Workspace.Read.All or Workspace.ReadWrite.All. The call can also be made by a service principal profile.

## Limitations

User permissions for workspaces take time to propagate and may not be immediately reflected in results; the Refresh User Permissions API call can be used to force an update. No rate limit or pagination-token behavior is stated for this operation beyond the manual `$top`/`$skip` parameters.
