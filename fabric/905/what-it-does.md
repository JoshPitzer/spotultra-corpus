---
plane: Fabric
spotultra_id: "905"
operation_id: Assets_Bulk_Add_(beta)
capability: shares/share/bulk-add
method: POST
path: /v1/workspaces/{workspaceId}/shares/{shareId}/assets/bulkAdd?beta=true
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 905 — Assets_Bulk_Add_(beta)

## Operation

POST `/v1/workspaces/{workspaceId}/shares/{shareId}/assets/bulkAdd?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Adds one or more Fabric items from the share's own workspace to a Share as assets; recipients are added with fabric/908 and policies with fabric/910.

The body needs `assets`, at least one, each with `item` (an item reference with `referenceType` `ById`, `itemId` and `workspaceId`) and optionally `shareAs` (`MirroredOneLake` or `Self`). The spec copy names `Self` as the default of `shareAs`, but every item type tried without it was stored as `MirroredOneLake`: lakehouse, ontology, eventhouse, warehouse, KQL database and mirrored database. `Self` is refused for a lakehouse and an eventhouse.

## What it returns or changes

Adds the assets to the share. It is long-running: 200 means done and carries the result, and 202 means the change is in progress, with `Location`, `x-ms-operation-id` and `Retry-After` headers to track it; the result is available when the operation completes. The 200 result is a `value` list of share assets, each with `item` (an item reference, `ById` with `itemId` and `workspaceId`, or `ByVariable`), `itemType`, `displayName` (the resolved name of the shared item), `shareAs` (`MirroredOneLake` or `Self`) and `addedDateTime`; the spec copy does not say whether it holds only the added assets or all of them. The first successful bulk add of content initializes the share, as fabric/907 does. Each change to a share's assets, recipients or policies increments its `shareVersion`, which fabric/789 returns.

## Who can call it and at what scope

Scoped to one share in one workspace. The caller needs write permission on the share and reshare permission on each asset being added. Delegated scopes: Item.ReadWrite.All and Item.Reshare.All, both. The tenant admin switch *External data sharing* must be enabled for the calling principal. Supported identities: user, service principal and managed identity.

## Limitations

This is a Beta release for evaluation and development only: callers must pass `beta=true`, the API may change, and it is not recommended for production use. The Share item is in Preview. A 429 response carries a `Retry-After` header. Only items in the share's workspace can be added. Errors: `ShareAssetItemNotFound` (an item was not found or is not accessible), `InvalidItemReference` (a malformed reference, or an item outside the share's workspace), `ShareAssetAlreadyExists` and `ItemNotFound` (no such share).
