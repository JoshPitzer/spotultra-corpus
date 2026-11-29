---
plane: PowerBI
spotultra_id: "80"
operation_id: Capacities_GetRefreshablesForCapacity
capability: capacities/refreshables/list
method: GET
path: /v1.0/myorg/capacities/{capacityId}/refreshables
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 80 — Capacities_GetRefreshablesForCapacity

## Commonly confused with

### PowerBI 12 — Admin_GetRefreshables

This sibling differs on two counts at once: it is Fabric-administrator scoped rather than standard-scoped, and it spans the whole tenant rather than one specific capacity.

Choose PowerBI 12 when: you are a Fabric administrator and need refreshables across the entire tenant, not one capacity.
Choose this operation when: you have standard access to one specific capacity and only want that capacity's refreshables.

### PowerBI 14 — Admin_GetRefreshablesForCapacity

Both are scoped to a single capacity, but sibling 14 is the Fabric-administrator version, letting an administrator reach a capacity's refreshables without needing standard access to it.

Choose PowerBI 14 when: you are a Fabric administrator inspecting a capacity you may not personally have standard access to.
Choose this operation when: you have standard access to the capacity yourself and don't need administrator rights.

### PowerBI 15 — Admin_GetRefreshableForCapacity

This sibling retrieves one specific refreshable by id under Fabric-administrator scope, rather than listing all of a capacity's refreshables under standard access.

Choose PowerBI 15 when: you are a Fabric administrator and already know a specific refreshable id.
Choose this operation when: you want the full list for the capacity under your own standard access.

### PowerBI 76 — Capacities_GetRefreshables

Both are standard-scoped, but sibling 76 spans every capacity the caller has access to rather than one specific capacity.

Choose PowerBI 76 when: you want refreshables across all capacities you have access to, not just one.
Choose this operation when: you already know the capacity id and only want that one capacity's refreshables.

### PowerBI 81 — Capacities_GetRefreshableForCapacity

This sibling retrieves one specific refreshable by id within the capacity, rather than listing all of them.

Choose PowerBI 81 when: you already know the specific refreshable id and just want that one item.
Choose this operation when: you want the full list of refreshables for the capacity.
