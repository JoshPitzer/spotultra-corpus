---
plane: Fabric
spotultra_id: "880"
operation_id: Items_List_Assets_(beta)
capability: shares/share-subscription/list-assets
method: GET
path: /v1/workspaces/{workspaceId}/shareSubscriptions/{shareSubscriptionId}/assets?beta=true
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 880 — Items_List_Assets_(beta)

## 1. Finding the shared data after synchronizing

A consumer synchronizes a new subscription with fabric/913, then calls this operation to get the IDs of the provisioned lakehouses and opens them in their own workspace.

## 2. Checking for new content

After a scheduled synchronization, a pipeline compares this operation's results with the previous run and reports any asset with a newer `addedDateTime`.

## 3. Explaining an empty list

A consumer gets an empty `value` right after creating the subscription with fabric/847. The subscription has not been synchronized yet, so they call fabric/913 first.
