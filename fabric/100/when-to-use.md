---
plane: Fabric
spotultra_id: "100"
operation_id: Users_ListAccessEntities
capability: user-access/user-access/list-access-entities
method: GET
path: /v1/admin/users/{userId}/access
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 100 — Users_ListAccessEntities

## Use this when

- As a Fabric administrator, you need a full inventory of every Fabric and Power BI item a specific user can access, tenant-wide.
- You're investigating a user's overall footprint across reports, lakehouses, notebooks, dashboards, and other item types in one call.
- You want to narrow the check to a single item type, such as only the reports or only the notebooks a user can reach.
- You need the exact permissions (read, write, reshare, explore, execute) a user holds on each item they can access, not just a yes/no answer.
- You're running an offboarding or access-review process and need to see everything a departing or flagged user currently has access to before deciding what to revoke.
- A service principal or managed identity used by a governance tool needs to enumerate a user's accessible items as part of an automated compliance scan.
