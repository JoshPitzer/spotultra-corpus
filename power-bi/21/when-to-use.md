---
plane: PowerBI
spotultra_id: "21"
operation_id: Dataflows_GetDataflowsAsAdmin
capability: tenant-inventory-audit/admin-dataflows/list
method: GET
path: /v1.0/myorg/admin/dataflows
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 21 — Dataflows_GetDataflowsAsAdmin

## Use this when

- You're a tenant administrator and need a complete inventory of every dataflow across the whole organization, not just the ones you personally have access to.
- You need to know who configured each dataflow in the tenant, using the `configuredBy` field, as part of an ownership review.
- You want the URL to each dataflow's definition file (`modelUrl`) across the tenant for a documentation or migration effort.
- You need to page through a very large tenant-wide dataflow list using `$top` and `$skip`.
- You want to narrow the tenant-wide dataflow list to a subset using an OData `$filter` condition, for example by workspace.
- You're compiling a governance report that needs each dataflow's name, description, and workspace ID across the tenant.
