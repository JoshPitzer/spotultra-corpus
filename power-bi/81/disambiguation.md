---
plane: PowerBI
spotultra_id: "81"
operation_id: Capacities_GetRefreshableForCapacity
capability: capacities/refreshables/get
method: GET
path: /v1.0/myorg/capacities/{capacityId}/refreshables/{refreshableId}
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 81 — Capacities_GetRefreshableForCapacity

## Commonly confused with

### PowerBI 12 — Admin_GetRefreshables

This sibling lists every refreshable across the whole tenant under Fabric-administrator scope, rather than returning one item by id under standard access.

Choose PowerBI 12 when: you are a Fabric administrator and want the tenant-wide list, not one specific item.
Choose this operation when: you have standard access to the capacity and already know the refreshable id you want.

### PowerBI 14 — Admin_GetRefreshablesForCapacity

This sibling lists every refreshable within one capacity under Fabric-administrator scope, rather than returning a single item by id under standard access.

Choose PowerBI 14 when: you are a Fabric administrator and want the full list for a capacity, not one specific item.
Choose this operation when: you have standard access to the capacity and already know the specific refreshable id.

### PowerBI 15 — Admin_GetRefreshableForCapacity

Both retrieve a single refreshable by id within one capacity, but sibling 15 is the Fabric-administrator version.

Choose PowerBI 15 when: you are a Fabric administrator, including for a capacity you don't personally have standard access to.
Choose this operation when: you have standard access to the capacity yourself and don't need administrator rights.

### PowerBI 76 — Capacities_GetRefreshables

This sibling lists refreshables across every capacity the caller has standard access to, rather than returning one item by id within one capacity.

Choose PowerBI 76 when: you want the full list across all capacities you have access to, not one specific item.
Choose this operation when: you already know the capacity id and refreshable id of one item.

### PowerBI 80 — Capacities_GetRefreshablesForCapacity

This sibling lists every refreshable within one capacity under standard access, rather than returning a single item by id.

Choose PowerBI 80 when: you want the full list of refreshables for the capacity, not one specific item.
Choose this operation when: you already know the specific refreshable id within that capacity.
