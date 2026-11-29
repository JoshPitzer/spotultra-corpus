---
plane: PowerBI
spotultra_id: "81"
operation_id: Capacities_GetRefreshableForCapacity
capability: capacities/refreshables/get
method: GET
path: /v1.0/myorg/capacities/{capacityId}/refreshables/{refreshableId}
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 81 — Capacities_GetRefreshableForCapacity

## Use this when

- You already know a capacity id and a refreshable id and just need that one dataset's refresh details.
- You have standard access to a capacity and want to check one dataset's refresh reliability without listing the whole capacity.
- You want to confirm whether one specific dataset has a refresh schedule configured, and what it is.
- You're following up on a monitoring alert that names a specific dataset's refreshable id.
- You need the most recent refresh's status and timing for one dataset you have access to, by id.
