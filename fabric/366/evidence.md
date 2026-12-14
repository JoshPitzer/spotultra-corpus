---
plane: Fabric
spotultra_id: "366"
operation_id: Items_Associate_Identity_(beta)
capability: fabric-items/item/associate-identity
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/identities/default/assign?beta=true
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 366 — Items_Associate_Identity_(beta)

## Spec source

`tools/sources/authoring/fabric-items/actions/item.json` — the operation located by `"x-spotultra-spotultra-id": "366"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/fabric-items/actions/item.json` (spec record)

"Associates the default identity with an item." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/identities/default/assign?beta=true"]["post"].summary`)
"This API is part of a Beta release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use. When calling this API, callers must specify `true` as the value for the query parameter `beta`." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/identities/default/assign?beta=true"]["post"].description`)
"This API supports long running operations (LRO)." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/identities/default/assign?beta=true"]["post"].description`)
"The caller must have *read and write* permissions for the item." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/identities/default/assign?beta=true"]["post"].description`)
Required Delegated Scopes: "Generic scope: Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/identities/default/assign?beta=true"]["post"].description`) or "Specific scope: *itemType*.ReadWrite.All (for example: Notebook.ReadWrite.All)" (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/identities/default/assign?beta=true"]["post"].description`).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — "When the item type in the call is supported. Check the corresponding API for the item type you're calling, to see if your call is supported." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/identities/default/assign?beta=true"]["post"].description`)
Request body: `assignmentType` (required, `IdentityAssignmentEntityType`, currently only value `Caller` — "User or service principal who makes the associate identity request." (`definitions["platform.IdentityAssignmentType"]["x-ms-enum"].values[0].description`)).
Responses: `200 OK` returns `UpdateItemIdentityResponse` with an `assignmentStatus` array of per-item results (`itemId`, `status` of `Succeeded` or `Failed`, optional `parentItemId`, optional `errorInfo`); `202 Accepted` means "identity association is in progress" (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/identities/default/assign?beta=true"]["post"].responses["202"].description`) with `Location` and `Retry-After` headers.
Default error codes: "ItemNotFound - The requested item was not found." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/identities/default/assign?beta=true"]["post"].responses.default.description`) and "InvalidRequest - Invalid association request." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/identities/default/assign?beta=true"]["post"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/items/associate-identity(beta)

Linked for reference. No text from this page is reproduced here.

### https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/associate-item-identity

For supported item types, the identity an item acts as is its associated identity, not its owner.
Switching a user-owned item to a service principal or a managed identity is done by updating its associated identity.
Items that support associated identities: Lakehouse, and Eventstream unless the eventstream takes Azure or Fabric Events as its source.
With the `Caller` assignment type, the item and every one of its child items take the calling user as their identity.
Required permission: Write, held by the identity making the call, for the item itself and for every child item.
Failure handling: the response's `errorInfo` property describes the failing child assignment, and no further child items are processed after that failure.
Limitations: with Azure Managed Identity as an item's associated identity, re-association may be needed whenever token validity changes (a credential update is one case), because the item depends on authentication tokens belonging to that identity.
Known issue: calling the API through a URL that includes the item type (for example `/lakehouses/{lakehouseId}/identities/...`) can fail with an error at present.
FAQ: the identity types that can be associated today are user principals, service principals and managed identities, and each item takes one associated identity.

## Upstream change

The spec copy was brought to `platform/swagger.json` paths["/workspaces/{workspaceId}/items/{itemId}/identities/default/assign?beta=true"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[assignmentStatus].items.members[+errorInfo.parameters]`

## Assignment target eligibility

The linked item-identity support article identifies Lakehouse and Eventstream as candidate families, with Eventstream source restrictions. The operation-specific record rule enforces the type boundary without changing the workspace inventory. Eventstream eligibility also depends on its definition: Azure or Fabric Events sources disqualify it. The generic inventory cannot establish that condition. A supported type does not establish caller permissions, a different current identity, or successful reassignment.
