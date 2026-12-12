---
plane: Fabric
spotultra_id: "880"
operation_id: Items_List_Assets_(beta)
capability: shares/share-subscription/list-assets
method: GET
path: /v1/workspaces/{workspaceId}/shareSubscriptions/{shareSubscriptionId}/assets?beta=true
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 880 — Items_List_Assets_(beta)

## Operation

GET `/v1/workspaces/{workspaceId}/shareSubscriptions/{shareSubscriptionId}/assets?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Lists the assets of a Share Subscription, the Fabric items provisioned in the consumer's workspace from the producer's share; the subscription's policies are listed by fabric/881.

## What it returns or changes

A read. The 200 response has a `value` array of provisioned assets, each with `item` (a reference to the consumer-side item created in the caller's workspace), `displayName` (the consumer-side name, which may carry a suffix to keep it unique among the workspace's items), `itemType` and `addedDateTime` (when the asset was added to the subscription). The list is empty until the subscription has been synchronized with fabric/913. Results are paged: pass the returned `continuationToken` (or follow `continuationUri`) to get the next page. Errors: `ItemNotFound` (no such Share Subscription) and `InvalidToken` (a malformed continuation token).

## Who can call it and at what scope

Scoped to one Share Subscription in one workspace. The caller needs read permission on the Share Subscription. Delegated scopes: Item.Read.All or Item.ReadWrite.All. The tenant admin switches *Enable Share Subscription*, *Enable Share Item* and *Users can accept external data shares* must be enabled for the calling principal. Supported identities: user, service principal and managed identity.

## Limitations

This is a Beta release for evaluation and development only: callers must pass `beta=true`, the API may change, and it is not recommended for production use. The Share Subscription item is in Preview. A 429 response carries a `Retry-After` header.
