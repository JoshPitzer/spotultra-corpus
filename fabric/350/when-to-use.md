---
plane: Fabric
spotultra_id: "350"
operation_id: Items_GetItem
capability: fabric-items/item/get
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 350 — Items_GetItem

## Use this when

- Someone already knows an item's ID and wants to check its current display name, description, or type.
- Someone wants to confirm which folder a specific item currently sits in.
- Someone wants to see which identity — user, service principal, or managed identity — is currently set as a specific item's default identity.
- Someone wants to check whether a sensitivity label is applied to a specific item.
- Someone is verifying that a previously created or updated item now has the properties expected before proceeding with another step.
