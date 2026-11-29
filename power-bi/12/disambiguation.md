---
plane: PowerBI
spotultra_id: "12"
operation_id: Admin_GetRefreshables
capability: capacities/refreshables/list
method: GET
path: /v1.0/myorg/admin/capacities/refreshables
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 12 — Admin_GetRefreshables

## Commonly confused with

### PowerBI 14 — Admin_GetRefreshablesForCapacity

Both are Fabric-administrator operations, but this one is tenant-wide while sibling 14 is scoped to one specific capacity.

Choose PowerBI 14 when: you already know the capacity and want that capacity's refreshables only, not every capacity in the tenant.
Choose this operation when: you want refreshables across every capacity in the tenant in one call, not just one capacity.

### PowerBI 15 — Admin_GetRefreshableForCapacity

This sibling retrieves one specific refreshable by id rather than listing all of them.

Choose PowerBI 15 when: you already have a capacity id and a refreshable id and want just that single item's details.
Choose this operation when: you want the full tenant-wide list of refreshables, not one item.

### PowerBI 76 — Capacities_GetRefreshables

Both cover every capacity without a capacity id in the path, but this operation is Fabric-administrator scoped while sibling 76 is the standard (non-admin) version, requiring Capacity.Read.All or Capacity.ReadWrite.All instead of Fabric-administrator rights.

Choose PowerBI 76 when: you are not a Fabric administrator and only want refreshables for capacities you personally have access to.
Choose this operation when: you need the Fabric-administrator view covering every capacity in the tenant, regardless of your personal capacity access.

### PowerBI 80 — Capacities_GetRefreshablesForCapacity

This sibling differs on two counts at once: it is standard-scoped rather than Fabric-administrator scoped, and it is limited to one specific capacity rather than the whole tenant.

Choose PowerBI 80 when: you have standard access to one capacity and only want that capacity's refreshables, without Fabric-administrator rights.
Choose this operation when: you are a Fabric administrator and need refreshables for every capacity in the tenant.

### PowerBI 81 — Capacities_GetRefreshableForCapacity

This sibling retrieves a single refreshable by id rather than listing all of them.

Choose PowerBI 81 when: you have standard access to a capacity and already know the refreshable id you want.
Choose this operation when: you want the full tenant-wide list of refreshables, not one item.
