---
plane: Fabric
spotultra_id: "744"
operation_id: Items_DeleteShareSubscription
capability: shares/share-subscription/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/shareSubscriptions/{shareSubscriptionId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 744 — Items_DeleteShareSubscription

## 1. Removing a revoked subscription

A consumer lists subscriptions with fabric/790, sees one with `status` `Revoked`, and deletes it with this operation.

## 2. Ending a data agreement

When a contract with a partner ends, the consumer checks the subscription with fabric/791 to confirm the producer tenant and then deletes it with this operation.

## 3. Re-subscribing

A subscription was created in the wrong folder. The consumer deletes it with this operation and, with a fresh invitation URL from the producer, creates a new one with fabric/847.
