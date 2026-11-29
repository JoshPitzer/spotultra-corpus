---
plane: Fabric
spotultra_id: "509"
operation_id: Items_CreateNotebook
capability: notebook/notebook/create
method: POST
path: /v1/workspaces/{workspaceId}/notebooks
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 509 — Items_CreateNotebook

## Operation

POST `/v1/workspaces/{workspaceId}/notebooks` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new notebook item in the specified Fabric workspace. The only required field in the request is `displayName`; a notebook can be created as an empty shell with just a name (and, optionally, a description), with no definition payload supplied at all — the spec's `CreateNotebookRequest` schema marks only `displayName` as required, and the documented basic example creates a notebook with just `displayName` and `description`. A `definition` can optionally be supplied at creation time to seed the new notebook with cells and code in either `ipynb` or `fabricGitSource` format, but this is not mandatory.

Because provisioning a notebook can take time, this operation supports long-running operations: the initial call can return either an immediate 201 response with the created notebook, or a 202 response indicating provisioning is still in progress, which the caller then tracks using the returned operation ID.

Optionally, the request can also place the new notebook into a specific folder (`folderId`) instead of the workspace root, and can apply a sensitivity label to it via `sensitivityLabelSettings`.

## What it returns or changes

On success, a new notebook item is added to the workspace. A 201 response returns the created `Notebook` object, including its generated `id`, `displayName`, `description`, `type`, `workspaceId`, and `sensitivityLabel`. A 202 response means the notebook is still provisioning; `Location`, `x-ms-operation-id`, and `Retry-After` headers let the caller poll for completion.

## Who can call it and at what scope

This operation is scoped to the workspace named by `workspaceId`; it creates the notebook in that workspace only. The caller must have a *contributor* workspace role. The required delegated scopes are Notebook.ReadWrite.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

The workspace must be on a supported Fabric capacity to create a notebook. A 429 response returns a `Retry-After` header. Documented error conditions include an invalid item type, a display name already in use within the workspace, a corrupted definition payload, and the workspace's item limit being exceeded. A notebook definition whose parts are in the `ipynb` form must state `definition.format` as `ipynb`: the spec says that `fabricGitSource` is used if no format is provided, and that a `.ipynb` part belongs to the `ipynb` format, so the service reads a `notebook-content.ipynb` part with no `format` as its default `.py` form and answers with the error `PyToIPynbFailure`.
