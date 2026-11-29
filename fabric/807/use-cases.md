---
plane: Fabric
spotultra_id: "807"
operation_id: Items_UpdateShareSubscription
capability: shares/share-subscription/update
method: PATCH
path: /v1/workspaces/{workspaceId}/shareSubscriptions/{shareSubscriptionId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 807 — Items_UpdateShareSubscription

## 1. Renaming a subscription

A consumer gives a subscription a clearer name by calling this operation with a new `displayName`.

## 2. Documenting the source

A data steward reads the producer tenant with fabric/791 and calls this operation to put the producer and purpose in the `description`.

## 3. Applying a naming convention

A script lists subscriptions with fabric/790 and calls this operation on each to add a standard prefix to the display name.
