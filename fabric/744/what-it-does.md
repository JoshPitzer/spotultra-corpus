---
plane: Fabric
spotultra_id: "744"
operation_id: Items_DeleteShareSubscription
capability: shares/share-subscription/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/shareSubscriptions/{shareSubscriptionId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 744 — Items_DeleteShareSubscription

## Operation

DELETE `/v1/workspaces/{workspaceId}/shareSubscriptions/{shareSubscriptionId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Deletes a Share Subscription item from a workspace.

## What it returns or changes

Removes the subscription. A 200 response has no body. An unknown subscription returns `ItemNotFound`.

## Who can call it and at what scope

Scoped to one Share Subscription in one workspace. The caller needs write permission on the Share Subscription. Delegated scope: Item.ReadWrite.All. The tenant admin switches *Enable Share Subscription*, *Users can accept external data shares* and *Enable Share Item* must be enabled for the calling principal. Supported identities: user, service principal and managed identity.

## Limitations

The Share Subscription item is in Preview. No throttling limit is stated.
