---
plane: Fabric
spotultra_id: "905"
operation_id: Assets_Bulk_Add_(beta)
capability: shares/share/bulk-add
method: POST
path: /v1/workspaces/{workspaceId}/shares/{shareId}/assets/bulkAdd?beta=true
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 905 — Assets_Bulk_Add_(beta)

## 1. Offering a new dataset

A producer creates a new lakehouse in the share's workspace and adds it to an existing share with this operation. Subscribers pick it up the next time they synchronize their Share Subscription with fabric/913.

## 2. Adding several items at once

A pipeline finds the IDs of four items in the share's workspace with fabric/343, then sends them in one `assets` array. The call returns 202, so it polls fabric/91 until it completes and reads the result with fabric/92.

## 3. Handling a duplicate

A retry of an earlier call fails with `ShareAssetAlreadyExists`. The script lists the share's assets with fabric/877, drops the items already present and sends the rest.
