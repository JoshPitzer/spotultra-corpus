---
plane: Fabric
spotultra_id: "791"
operation_id: Items_GetShareSubscription
capability: shares/share-subscription/get
method: GET
path: /v1/workspaces/{workspaceId}/shareSubscriptions/{shareSubscriptionId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 791 — Items_GetShareSubscription

## 1. Waiting for content

Right after creating a subscription with fabric/847, a consumer calls this operation and sees `status` `Pending`; they call it again later until it reads `Active`.

## 2. Identifying the producer

An auditor lists subscriptions with fabric/790 and, for each, calls this operation to read `producerTenantDetails` with the producer's display name and verified domain.

## 3. Checking for updates

A consumer records `shareVersion` from this operation each day; when it changes they know new content from the producer has been synchronized.
