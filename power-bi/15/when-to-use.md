---
plane: PowerBI
spotultra_id: "15"
operation_id: Admin_GetRefreshableForCapacity
capability: capacities/refreshables/get
method: GET
path: /v1.0/myorg/admin/capacities/{capacityId}/refreshables/{refreshableId}
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 15 — Admin_GetRefreshableForCapacity

## Use this when

- You already know a specific capacity id and refreshable id and just need that one dataset's refresh details.
- You're a Fabric administrator following up on one flagged dataset and want its refresh history without pulling the whole capacity's list.
- You want to check whether one specific dataset has a refresh schedule configured, and what it is.
- You need administrator-level access to one refreshable's details in a capacity you don't personally belong to.
- You're confirming the outcome of one dataset's most recent refresh — status, timing, and failure detail — by id.
