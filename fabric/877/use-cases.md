---
plane: Fabric
spotultra_id: "877"
operation_id: Assets_List_(beta)
capability: shares/share/list
method: GET
path: /v1/workspaces/{workspaceId}/shares/{shareId}/assets?beta=true
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 877 — Assets_List_(beta)

## 1. Auditing what a share exposes

A producer lists their shares with fabric/788 and, for each, calls this operation to record which items are offered to external recipients and since when.

## 2. Removing an item from a share

A table should no longer be shared. The producer finds its `item` reference in this operation's results and passes it to fabric/906.

## 3. Verifying a bulk add

After adding three lakehouses with fabric/905, a pipeline calls this operation and checks that each appears with the expected `shareAs` value.
