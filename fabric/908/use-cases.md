---
plane: Fabric
spotultra_id: "908"
operation_id: Recipients_Bulk_Add_(beta)
capability: shares/share/bulk-add
method: POST
path: /v1/workspaces/{workspaceId}/shares/{shareId}/recipients/bulkAdd?beta=true
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 908 — Recipients_Bulk_Add_(beta)

## 1. Adding a partner analyst

A producer adds a partner analyst by `userPrincipalName` and `tenantId`, then reads the share with fabric/789 and sends the analyst the `invitationUrl`.

## 2. Adding an automation identity

A partner wants to subscribe from a pipeline. The producer adds the partner's service principal with its `principalId` and `tenantId`, and checks with fabric/878 that it appears as `Pending`.

## 3. Avoiding duplicates

A call fails with `ShareRecipientAlreadyExists`. The script lists the recipients with fabric/878 and sends only those not yet on the share.
