---
plane: Fabric
spotultra_id: "906"
operation_id: Assets_Bulk_Remove_(beta)
capability: shares/share/bulk-remove
method: POST
path: /v1/workspaces/{workspaceId}/shares/{shareId}/assets/bulkRemove?beta=true
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 906 — Assets_Bulk_Remove_(beta)

## Operation

POST `/v1/workspaces/{workspaceId}/shares/{shareId}/assets/bulkRemove?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Removes one or more assets from a Share, identified by item reference, so the share no longer offers those items; recipients are removed with fabric/909 and policies with fabric/911.

The body needs `items`, at least one, each an item reference with `referenceType` `ById`, `itemId` and `workspaceId`.

## What it returns or changes

Removes the assets from the share; the items themselves stay in the workspace. It is long-running: 200 means done, with no body, and 202 means the change is in progress, with `Location`, `x-ms-operation-id` and `Retry-After` headers to track it. Each change to a share's assets, recipients or policies increments its `shareVersion`, which fabric/789 returns.

## Who can call it and at what scope

Scoped to one share in one workspace. The caller needs write permission on the share and reshare permission on each asset being removed. Delegated scopes: Item.ReadWrite.All and Item.Reshare.All, both. The tenant admin switch *External data sharing* must be enabled for the calling principal. Supported identities: user, service principal and managed identity.

## Limitations

This is a Beta release for evaluation and development only: callers must pass `beta=true`, the API may change, and it is not recommended for production use. The Share item is in Preview. A 429 response carries a `Retry-After` header. A call cannot remove a share's last asset: when the removal would leave the share with no assets, the service refuses with 400 `ShareValidationErrorCode` ("A share must currently retain at least one asset."), whether or not the share has recipients. To remove the last asset, delete the share (Fabric 743). Errors: `ShareAssetNotFound` (an item is not an asset of the share), `InvalidItemReference` (a malformed reference) and `ItemNotFound` (no such share).
