---
plane: Fabric
spotultra_id: "913"
operation_id: Items_Synchronize_(beta)
capability: shares/share-subscription/synchronize
method: POST
path: /v1/workspaces/{workspaceId}/shareSubscriptions/{shareSubscriptionId}/synchronize?beta=true
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 913 — Items_Synchronize_(beta)

## 1. Activating a new subscription

A consumer creates a subscription with fabric/847 and calls this operation. It returns 202; they poll fabric/91 until it succeeds, see `status` `Active` with fabric/791, and list the new items with fabric/880.

## 2. Scheduled refresh

A nightly job calls this operation for each subscription so that items the producer added or removed, and changed expirations, reach the consumer's workspace. It compares `shareVersion` from fabric/791 before and after.

## 3. Detecting a revoked share

A synchronization fails with `ShareSubscriptionRevoked`. The job stops retrying and alerts the data owner that the producer has withdrawn the share.
