---
plane: Fabric
spotultra_id: "511"
operation_id: Items_GetNotebook
capability: notebook/notebook/get
method: GET
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 511 — Items_GetNotebook

## Spec source

`tools/sources/authoring/notebook/actions/notebook.json` — the operation located by `"x-spotultra-spotultra-id": "511"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/notebook/actions/notebook.json` (spec record)

Returns properties of the specified notebook. (`paths["/v1/workspaces/{workspaceId}/notebooks/{notebookId}"]["get"].summary`)
Permissions: the caller must have *read* permissions for the notebook. (`paths["/v1/workspaces/{workspaceId}/notebooks/{notebookId}"]["get"].description`)
Required Delegated Scopes: Notebook.Read.All or Notebook.ReadWrite.All or Item.Read.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/notebooks/{notebookId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/notebook/items/get-notebook

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/notebooks/{notebookId}`.
200 response returns the `Notebook` object.
The documented sample response includes `displayName`, `description`, `type`, `workspaceId`, `id`, and `sensitivityLabel` — the notebook's basic properties, not its cell content.
429 response returns a `Retry-After` header.
Common error code: `ItemNotFound` — the requested item was not found.

## Upstream change

The spec copy was brought to `notebook/swagger.json` paths["/workspaces/{workspaceId}/notebooks/{notebookId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
