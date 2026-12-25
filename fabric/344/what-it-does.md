---
plane: Fabric
spotultra_id: "344"
operation_id: Items_CreateItem
capability: fabric-items/item/create
method: POST
path: /v1/workspaces/{workspaceId}/items
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 344 — Items_CreateItem

## Operation

POST `/v1/workspaces/{workspaceId}/items` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new item — a Lakehouse, Notebook, semantic model, or any other supported item type — inside a specified Fabric workspace. The caller supplies a display name and the item type, and optionally a description, a target folder, creation properties, or a full item definition. Because provisioning some item types can take time, this operation supports long-running operations: the service may respond immediately with the created item, or accept the request and let the caller poll for completion.

Two different ways of shaping the new item's content are supported — a `creationPayload` of type-specific properties, or a `definition` (a full set of definition parts) — but only one of the two may be supplied in a single request, never both.

## What it returns or changes

On success, this operation adds a new item to the workspace's item inventory and returns the created `Item` object, including its assigned ID, display name, description, type, workspace ID, and folder ID. If the item requires further provisioning, the response instead accepts the request and provides a `Location` header and an `x-ms-operation-id` to track completion, plus a `Retry-After` interval. Supplying `folderId` places the item in that folder instead of the workspace root; supplying `sensitivityLabelSettings` applies a sensitivity label as part of creation.

## Who can call it and at what scope

Effects are scoped to the single workspace named in the request — the new item is created only in that workspace. The caller must hold the *contributor* workspace role (or higher) for that workspace. The required delegated scope is the generic `Item.ReadWrite.All` or a type-specific scope such as `Notebook.ReadWrite.All`. User identities are always supported; service principals and managed identities are supported when the specific item type being created supports them (for example, semantic models do).

## Limitations

Creating a non-PowerBI Fabric item requires the workspace to be on a supported Fabric capacity. Creating a PowerBI item requires the caller to hold the appropriate license. A single request must use either `creationPayload` or `definition`, never both. The display name must follow the rules of the item type: an ontology (`fabric/528`) and a digital twin builder (`fabric/237`) take only letters, numbers and underscores, with a letter first. The service also enforces a rate limit, returning a `Retry-After` header on `429` responses. A notebook definition whose parts are in the `ipynb` form must state `definition.format` as `ipynb`: the notebook spec (`tools/sources/authoring/notebook/actions/notebook.json`) says that `fabricGitSource` is used if no format is provided, and that a `.ipynb` part belongs to the `ipynb` format, so the service reads a `notebook-content.ipynb` part with no `format` as its default `.py` form and answers with the error `PyToIPynbFailure`. The item type `AnomalyDetector` is still a published value of `type`, but Fabric no longer creates Anomaly Detector items through the public API: this operation refuses it with HTTP 400 `ADPublicApiOperationDisabled`, and there is no replacement.
