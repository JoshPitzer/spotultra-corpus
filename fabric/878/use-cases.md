---
plane: Fabric
spotultra_id: "878"
operation_id: Recipients_List_(beta)
capability: shares/share/list
method: GET
path: /v1/workspaces/{workspaceId}/shares/{shareId}/recipients?beta=true
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 878 — Recipients_List_(beta)

## 1. Following up on pending invitations

A producer calls this operation and finds two recipients with `invitationAcceptanceStatus` `Pending` after a week, so they resend the invitation URL read with fabric/789.

## 2. Withdrawing a recipient

A partner contract ends. The producer finds the partner's identity in this operation's results and passes it unchanged to fabric/909.

## 3. Access review

A compliance review lists every share with fabric/788 and calls this operation on each to report external recipients, their tenants and the dates they accepted.
