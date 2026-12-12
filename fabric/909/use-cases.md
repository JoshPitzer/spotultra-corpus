---
plane: Fabric
spotultra_id: "909"
operation_id: Recipients_Bulk_Remove_(beta)
capability: shares/share/bulk-remove
method: POST
path: /v1/workspaces/{workspaceId}/shares/{shareId}/recipients/bulkRemove?beta=true
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 909 — Recipients_Bulk_Remove_(beta)

## 1. Ending a partnership

A producer lists recipients with fabric/878, selects the partner tenant's entries and passes their identities to this operation.

## 2. Removing a pending invitation

A user who never accepted is still `Pending` after a month. The producer withdraws them with this operation rather than leaving the offer open.

## 3. Handling a stale identity

A call fails with `ShareRecipientNotFound` because a colleague already withdrew one of the recipients. The script lists the current recipients with fabric/878 and sends only the identities still present, exactly as listed.
