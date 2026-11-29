---
plane: Fabric
spotultra_id: "560"
operation_id: Items_CreateReflex
capability: reflexes/reflex/create
method: POST
path: /v1/workspaces/{workspaceId}/reflexes
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 560 — Items_CreateReflex

## Commonly confused with

### Fabric 559 — Items_ListReflexes

This sibling lists the Reflex items that already exist in a workspace rather than creating a new one.

Choose Fabric 559 when: the goal is to see the Reflex items that already exist in a workspace.
Choose this operation when: the goal is to bring a brand-new Reflex item into existence in a workspace.

### Fabric 561 — Items_DeleteReflex

This sibling permanently or soft-deletes an existing Reflex item rather than provisioning a new one.

Choose Fabric 561 when: an existing Reflex item needs to be removed from a workspace.
Choose this operation when: a new Reflex item needs to be added to a workspace.

### Fabric 562 — Items_GetReflex

This sibling retrieves the properties of an existing Reflex item by ID rather than creating one.

Choose Fabric 562 when: an already-existing Reflex item's properties need to be read.
Choose this operation when: no matching Reflex item exists yet and one needs to be provisioned.

### Fabric 563 — Items_UpdateReflex

This sibling changes the display name or description of an existing Reflex item rather than creating a new item.

Choose Fabric 563 when: an existing Reflex item's display name or description needs to change.
Choose this operation when: the Reflex item does not exist yet and needs to be created.

### Fabric 564 — Items_GetReflexDefinition

This sibling retrieves the definition content of an existing Reflex item rather than creating a new item.

Choose Fabric 564 when: an existing Reflex item's definition content needs to be read.
Choose this operation when: a new Reflex item needs to be provisioned, optionally with an initial definition supplied at creation time.

### Fabric 565 — Items_UpdateReflexDefinition

This sibling replaces the definition content of an existing Reflex item rather than creating a new item.

Choose Fabric 565 when: an existing Reflex item's definition content needs to be overwritten.
Choose this operation when: the Reflex item does not exist yet and needs to be created, optionally with its definition supplied up front.
