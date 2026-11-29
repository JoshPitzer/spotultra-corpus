---
plane: Fabric
spotultra_id: "512"
operation_id: Items_UpdateNotebook
capability: notebook/notebook/update
method: PATCH
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 512 — Items_UpdateNotebook

## Spec source

`tools/sources/authoring/notebook/actions/notebook.json` — the operation located by `"x-spotultra-spotultra-id": "512"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/notebook/actions/notebook.json` (spec record)

Updates the properties of the specified notebook. (`paths["/v1/workspaces/{workspaceId}/notebooks/{notebookId}"]["patch"].summary`)
Permissions: the caller must have *read and write* permissions for the notebook. (`paths["/v1/workspaces/{workspaceId}/notebooks/{notebookId}"]["patch"].description`)
Required Delegated Scopes: Notebook.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/notebooks/{notebookId}"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/notebook/items/update-notebook

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `PATCH https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/notebooks/{notebookId}`.
Request body (`UpdateNotebookRequest`): `displayName` (optional — must follow item-type naming rules) and `description` (optional, max 256 characters). No other fields, and no `definition`, are part of this request body.
200 response returns the updated `Notebook` object.
429 response returns a `Retry-After` header.
Common error codes: `ItemNotFound` — the requested item was not found; `InvalidRequest` — invalid update request.

## Upstream change

The spec copy was brought to `notebook/swagger.json` paths["/workspaces/{workspaceId}/notebooks/{notebookId}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
