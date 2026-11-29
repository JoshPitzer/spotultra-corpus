---
plane: PowerBI
spotultra_id: "80"
operation_id: Capacities_GetRefreshablesForCapacity
capability: capacities/refreshables/list
method: GET
path: /v1.0/myorg/capacities/{capacityId}/refreshables
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 80 — Capacities_GetRefreshablesForCapacity

## Use this when

- You already know the id of one capacity you have access to and want just that capacity's dataset refreshes.
- You want to check refresh reliability for a single capacity without pulling every capacity you have access to.
- You're troubleshooting refresh issues reported against one particular capacity you're a member of.
- You want a per-capacity refresh report and are calling this once per capacity you manage.
- You need refresh schedule and failure details for datasets in one capacity, using your own standard access rather than administrator rights.
