---
plane: Fabric
spotultra_id: "881"
operation_id: Items_List_Share_Policies_(beta)
capability: shares/share-subscription/list-share-policies
method: GET
path: /v1/workspaces/{workspaceId}/shareSubscriptions/{shareSubscriptionId}/sharePolicies?beta=true
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 881 — Items_List_Share_Policies_(beta)

## Operation

GET `/v1/workspaces/{workspaceId}/shareSubscriptions/{shareSubscriptionId}/sharePolicies?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Lists the policies of a Share Subscription, the read-only governance rules from the producer that limit the consumer's use of the shared data, such as when access expires; the subscription's assets are listed by fabric/880.

## What it returns or changes

A read. The 200 response has a `value` array of policies, each with `id` and `type`; the only type defined is `Expiration`, which carries `expirationDateTime`, the UTC time at which the caller's access to the shared content ends. The list is empty until the subscription has been synchronized with fabric/913. Results are paged: pass the returned `continuationToken` (or follow `continuationUri`) to get the next page. Errors: `ItemNotFound` (no such Share Subscription) and `InvalidToken` (a malformed continuation token).

## Who can call it and at what scope

Scoped to one Share Subscription in one workspace. The caller needs read permission on the Share Subscription. Delegated scopes: Item.Read.All or Item.ReadWrite.All. The tenant admin switches *Enable Share Subscription*, *Enable Share Item* and *Users can accept external data shares* must be enabled for the calling principal. Supported identities: user, service principal and managed identity.

## Limitations

This is a Beta release for evaluation and development only: callers must pass `beta=true`, the API may change, and it is not recommended for production use. The Share Subscription item is in Preview. A 429 response carries a `Retry-After` header. The policies cannot be changed from the consumer side; the producer changes them on the share (fabric/912). The consumer-side type is named `Expiration`, while the producer's is `ShareExpiration`.
