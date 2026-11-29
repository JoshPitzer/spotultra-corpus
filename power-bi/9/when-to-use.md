---
plane: PowerBI
spotultra_id: "9"
operation_id: Admin_GetCapacitiesAsAdmin
capability: capacities/capacities/list-as-admin
method: GET
path: /v1.0/myorg/admin/capacities
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 9 — Admin_GetCapacitiesAsAdmin

## Use this when

- You're a Fabric administrator and need the full inventory of capacities across the whole organization, not just the ones you personally administer.
- You want to see who administers each capacity tenant-wide, using the `admins` field.
- You need each capacity's assigned encryption key details alongside its other properties, by expanding `tenantKey`.
- You're auditing capacity usage or SKU distribution across the entire tenant.
- You want a tenant-wide view of capacity state (Active, Suspended, and so on) for governance or reporting purposes.
