---
plane: PowerBI
spotultra_id: "14"
operation_id: Admin_GetRefreshablesForCapacity
capability: capacities/refreshables/list
method: GET
path: /v1.0/myorg/admin/capacities/{capacityId}/refreshables
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 14 — Admin_GetRefreshablesForCapacity

## Commonly confused with

### PowerBI 12 — Admin_GetRefreshables

Both are Fabric-administrator operations, but this one is scoped to one specific capacity while sibling 12 spans the whole tenant.

Choose PowerBI 12 when: you want refreshables across the whole tenant, not one capacity.
Choose this operation when: you already know the capacity id and only want that capacity's refreshables.

### PowerBI 15 — Admin_GetRefreshableForCapacity

This sibling retrieves one specific refreshable by id within the capacity, rather than listing all of them.

Choose PowerBI 15 when: you already have a refreshable id within the capacity and want that single item's details.
Choose this operation when: you want the full list of refreshables for the capacity.

### PowerBI 76 — Capacities_GetRefreshables

This sibling differs on two counts at once: it is standard-scoped rather than Fabric-administrator scoped, and it spans every capacity the caller has access to rather than one specific capacity.

Choose PowerBI 76 when: you are not a Fabric administrator and want refreshables across every capacity you personally have access to.
Choose this operation when: you are a Fabric administrator inspecting one specific capacity, including a capacity you don't personally have standard access to.

### PowerBI 80 — Capacities_GetRefreshablesForCapacity

Both are scoped to a single capacity, but this operation is Fabric-administrator scoped while sibling 80 is the standard (non-admin) version, requiring Capacity.Read.All or Capacity.ReadWrite.All on that capacity.

Choose PowerBI 80 when: you have standard access to the capacity yourself and don't need Fabric-administrator rights.
Choose this operation when: you need Fabric-administrator scope to reach the capacity's refreshables, including a capacity you don't personally have standard access to.

### PowerBI 81 — Capacities_GetRefreshableForCapacity

This sibling retrieves a single refreshable by id within the capacity, rather than listing all of them.

Choose PowerBI 81 when: you have standard access to the capacity and want one specific refreshable's details.
Choose this operation when: you need the Fabric-administrator list of every refreshable in the capacity.
