---
plane: Fabric
spotultra_id: "541"
operation_id: Items_ListOrgAppAudiences
capability: apps/org-app-audiences/list
method: GET
path: /v1/workspaces/{workspaceId}/orgAppAudiences
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 541 — Items_ListOrgAppAudiences

## Spec source

`tools/sources/authoring/apps/actions/org-app-audiences.json` — the operation located by `"x-spotultra-spotultra-id": "541"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/apps/actions/org-app-audiences.json` (spec record)

Permissions: the caller must have a viewer workspace role. (`paths["/v1/workspaces/{workspaceId}/orgAppAudiences"]["get"].description`)
Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/orgAppAudiences"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/orgappaudience/items/list-org-app-audiences

Returns a list of OrgAppAudiences from the specified workspace. This API supports pagination.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Query parameters: `recursive` (lists items in a folder and its nested folders when true, or just the folder when false; default true), `rootFolderId` (filter items to a specific root folder; the workspace is used as the root folder if not provided), `continuationToken` (retrieves the next page of results).
The 200 response returns an `OrgAppAudiences` object: a `value` array of `OrgAppAudience` items (each with `id`, `displayName`, `description`, `type`, `workspaceId`, and optional `sensitivityLabel`), plus `continuationToken` and `continuationUri` fields that are present only when more pages remain.
429 Too Many Requests returns a `Retry-After` header indicating how long to wait before retrying.
Other error codes include `InvalidItemType` — invalid item type.

## Upstream change

The spec copy was brought to `orgAppAudience/swagger.json` paths["/workspaces/{workspaceId}/orgAppAudiences"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+logicalId]`
