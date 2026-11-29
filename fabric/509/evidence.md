---
plane: Fabric
spotultra_id: "509"
operation_id: Items_CreateNotebook
capability: notebook/notebook/create
method: POST
path: /v1/workspaces/{workspaceId}/notebooks
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 509 — Items_CreateNotebook

## Spec source

`tools/sources/authoring/notebook/actions/notebook.json` — the operation located by `"x-spotultra-spotultra-id": "509"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/notebook/actions/notebook.json` (spec record)

Permissions: the caller must have a *contributor* workspace role. (`paths["/v1/workspaces/{workspaceId}/notebooks"]["post"].description`)
Required Delegated Scopes: Notebook.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/notebooks"]["post"].description`)
Limitations: to create a notebook the workspace must be on a supported Fabric capacity. (`paths["/v1/workspaces/{workspaceId}/notebooks"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/notebook/items/create-notebook

Creates a notebook in the specified workspace. This API supports long running operations (LRO).
To create a notebook with a definition, refer to the Notebook definition article.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/notebooks`.
Request body (`CreateNotebookRequest`): `displayName` (required — must follow item-type naming rules), `definition` (optional `NotebookDefinition`), `description` (optional, max 256 characters), `folderId` (optional; if not specified or null, the notebook is created with the workspace as its folder), `sensitivityLabelSettings` (optional).
The documented example for creating a notebook sends a request body with just `displayName` and `description` and no `definition` field, confirming a notebook can be created without supplying a definition payload.
`NotebookDefinition`: `format` (optional, `ipynb` or `fabricGitSource`; defaults to `fabricGitSource`), `parts` (array of `NotebookDefinitionPart`, each with `path`, `payload`, `payloadType`).
201 response returns the created `Notebook` object. 202 response indicates the notebook is still provisioning, with `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking the long-running operation.
429 response returns a `Retry-After` header.
Common error codes: `InvalidItemType` — item type is invalid; `ItemDisplayNameAlreadyInUse` — item display name is already used; `CorruptedPayload` — the provided payload is corrupted; `WorkspaceItemsLimitExceeded` — workspace item limit exceeded.

## Upstream change

The spec copy was brought to `notebook/swagger.json` paths["/workspaces/{workspaceId}/notebooks"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[201].members[+logicalId]`
