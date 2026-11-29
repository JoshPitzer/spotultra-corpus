---
plane: Fabric
spotultra_id: "366"
operation_id: Items_Associate_Identity_(beta)
capability: fabric-items/item/associate-identity
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/identities/default/assign?beta=true
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 366 — Items_Associate_Identity_(beta)

## Use this when

- Someone wants to move an item off dependence on its original owner's user account and onto a service principal or managed identity.
- Someone is automating identity management for items and wants to update the associated identity through an API rather than a manual ownership transfer.
- Someone whose credentials or access are changing wants an item's dependent connections to keep working by reassigning its identity to a more durable principal.
- Someone is preparing a Lakehouse or Eventstream for handover to a team and wants the item to run under a stable, non-personal identity going forward.
