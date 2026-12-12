---
plane: Fabric
spotultra_id: "881"
operation_id: Items_List_Share_Policies_(beta)
capability: shares/share-subscription/list-share-policies
method: GET
path: /v1/workspaces/{workspaceId}/shareSubscriptions/{shareSubscriptionId}/sharePolicies?beta=true
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 881 — Items_List_Share_Policies_(beta)

## 1. Planning around an expiry

A consumer reads the `Expiration` policy of a subscription and schedules a reminder to ask the producer for an extension before `expirationDateTime`.

## 2. Picking up a changed policy

The producer extended the share's expiration. The consumer synchronizes with fabric/913, which refreshes governance rules, and then sees the later date here.

## 3. Auditing incoming shares

An auditor lists subscriptions with fabric/790 and calls this operation on each to report when each external dataset stops being available.
