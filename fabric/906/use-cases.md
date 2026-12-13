---
plane: Fabric
spotultra_id: "906"
operation_id: Assets_Bulk_Remove_(beta)
capability: shares/share/bulk-remove
method: POST
path: /v1/workspaces/{workspaceId}/shares/{shareId}/assets/bulkRemove?beta=true
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 906 — Assets_Bulk_Remove_(beta)

## 1. Withdrawing a sensitive table

A review finds that a share includes a table with personal data. The producer reads its `item` reference with fabric/877 and removes it with this operation; recipients' copies drop it when their subscription next synchronizes with fabric/913.

## 2. Correcting a mistake

A pipeline added the wrong lakehouse with fabric/905. It calls this operation with that lakehouse's reference and adds the right one.

## 3. Handling a stale list

A removal fails with `ShareAssetNotFound` because a colleague already removed the item. The script lists the assets again with fabric/877 and removes only those still present.
