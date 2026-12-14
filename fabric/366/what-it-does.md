---
plane: Fabric
spotultra_id: "366"
operation_id: Items_Associate_Identity_(beta)
capability: fabric-items/item/associate-identity
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/identities/default/assign?beta=true
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 366 — Items_Associate_Identity_(beta)

## Operation

POST `/v1/workspaces/{workspaceId}/items/{itemId}/identities/default/assign?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This preview operation associates a default identity with a specific item, replacing the item's historical dependence on its owning user. Items such as Lakehouses and most Eventstreams use this associated identity — instead of the owner — for things like accessing connections. The request sets the identity to the calling identity (the `Caller`): a user, service principal, or managed identity making the call. This lets an item that was originally created and owned by a person be moved onto a service principal or managed identity without a manual ownership transfer. This operation supports long-running operations, since the assignment may also need to propagate to the item's child items.

## What it returns or changes

On success, the item's default identity — and the default identity of any child items — is set to the calling identity. The response reports, per item, whether the assignment `Succeeded` or `Failed`, including the item's ID and, for child items, the parent item's ID; a failed child assignment includes `errorInfo` and stops the operation. If the work isn't complete immediately, the response instead accepts the request and returns a `Location` header and a `Retry-After` interval for polling. Only one identity can be associated with an item at a time.

## Who can call it and at what scope

The effect is scoped to the single named item and its child items, not the workspace or tenant. The caller must have *read and write* permissions on the item and all of its child items. The required delegated scope is the generic `Item.ReadWrite.All` or a type-specific scope such as `Notebook.ReadWrite.All`. User identities are always supported; service principals and managed identities are supported when the specific item type supports them.

## Limitations

This API is in beta: it is provided for evaluation and development, may change, and is not recommended for production use; the `beta=true` query parameter is mandatory. Assignment candidates are Lakehouse and Eventstream items. For Eventstream, inspect the definition first: an Azure or Fabric Events source makes the item ineligible. The item inventory exposes type but does not establish this source condition. DataPipeline and Notebook are not assignment targets. An item associated with an Azure Managed Identity depends on that identity's token validity, and may need re-association if credentials change. Calling the identity-assignment URL with the item type embedded in the path (rather than the documented `items` path) is a known source of errors.
