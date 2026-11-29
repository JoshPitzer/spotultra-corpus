---
plane: PowerBI
spotultra_id: "15"
operation_id: Admin_GetRefreshableForCapacity
capability: capacities/refreshables/get
method: GET
path: /v1.0/myorg/admin/capacities/{capacityId}/refreshables/{refreshableId}
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 15 — Admin_GetRefreshableForCapacity

## Commonly confused with

### PowerBI 12 — Admin_GetRefreshables

This sibling lists every refreshable across the whole tenant rather than returning one item by id.

Choose PowerBI 12 when: you want the full tenant-wide list of refreshables, not one specific item.
Choose this operation when: you already have a capacity id and a refreshable id and want just that item.

### PowerBI 14 — Admin_GetRefreshablesForCapacity

This sibling lists every refreshable within one capacity rather than returning a single item by id.

Choose PowerBI 14 when: you want the full list of refreshables for one capacity, not one specific item.
Choose this operation when: you already know the specific refreshable id within that capacity.

### PowerBI 76 — Capacities_GetRefreshables

This sibling lists refreshables across every capacity the caller has standard access to, rather than returning one item by id.

Choose PowerBI 76 when: you want a list under standard (non-admin) access across your accessible capacities, not one specific item.
Choose this operation when: you want one specific refreshable by id under Fabric-administrator scope.

### PowerBI 80 — Capacities_GetRefreshablesForCapacity

This sibling lists every refreshable within one capacity under standard access, rather than returning one item by id.

Choose PowerBI 80 when: you want the full list for one capacity under standard access, not one specific item.
Choose this operation when: you want one specific refreshable by id and need Fabric-administrator scope.

### PowerBI 81 — Capacities_GetRefreshableForCapacity

Both retrieve a single refreshable by id within one capacity, but this operation is Fabric-administrator scoped while sibling 81 is the standard (non-admin) version.

Choose PowerBI 81 when: you have standard access to the capacity and don't need Fabric-administrator rights.
Choose this operation when: you need Fabric-administrator scope to reach the refreshable, including in a capacity you don't personally have standard access to.
