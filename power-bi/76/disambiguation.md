---
plane: PowerBI
spotultra_id: "76"
operation_id: Capacities_GetRefreshables
capability: capacities/refreshables/list
method: GET
path: /v1.0/myorg/capacities/refreshables
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 76 — Capacities_GetRefreshables

## Commonly confused with

### PowerBI 12 — Admin_GetRefreshables

Both cover every capacity without a capacity id in the path, but this operation is the standard (non-admin) version, requiring Capacity.Read.All or Capacity.ReadWrite.All, while sibling 12 is Fabric-administrator scoped.

Choose PowerBI 12 when: you are a Fabric administrator and need refreshables across every capacity in the tenant, including capacities you don't personally have access to.
Choose this operation when: you only want refreshables for capacities you personally have access to.

### PowerBI 14 — Admin_GetRefreshablesForCapacity

This sibling differs on two counts at once: it is Fabric-administrator scoped rather than standard-scoped, and it is limited to one specific capacity rather than every capacity the caller has access to.

Choose PowerBI 14 when: you are a Fabric administrator and want just one specific capacity's refreshables.
Choose this operation when: you want refreshables across every capacity you personally have access to.

### PowerBI 15 — Admin_GetRefreshableForCapacity

This sibling retrieves one specific refreshable by id under Fabric-administrator scope, rather than listing many under standard access.

Choose PowerBI 15 when: you are a Fabric administrator and already know a specific capacity id and refreshable id.
Choose this operation when: you want the full list across your accessible capacities, not one item.

### PowerBI 80 — Capacities_GetRefreshablesForCapacity

Both are standard-scoped, but this operation spans every capacity the caller has access to while sibling 80 is limited to one specific capacity.

Choose PowerBI 80 when: you already know the capacity id and only want that one capacity's refreshables.
Choose this operation when: you want refreshables across every capacity you have access to, not just one.

### PowerBI 81 — Capacities_GetRefreshableForCapacity

This sibling retrieves one specific refreshable by id under standard scope, rather than listing many across all accessible capacities.

Choose PowerBI 81 when: you already know a capacity id and refreshable id of one item.
Choose this operation when: you want the full list across every capacity you have access to.
