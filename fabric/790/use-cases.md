---
plane: Fabric
spotultra_id: "790"
operation_id: Items_ListShareSubscriptions
capability: shares/share-subscription/list
method: GET
path: /v1/workspaces/{workspaceId}/shareSubscriptions
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 790 — Items_ListShareSubscriptions

## 1. Subscription inventory

A consumer team calls this operation, following `continuationToken` until there are no more pages, and reports each subscription's name, `status` and `shareVersion`.

## 2. Finding revoked subscriptions

A cleanup job lists subscriptions with this operation, keeps those with `status` `Revoked` or `Expired`, and deletes them with fabric/744.

## 3. Checking producers

Because list results omit the producer tenant, an auditor lists subscriptions with this operation and then calls fabric/791 on each to read `producerTenantDetails`.
