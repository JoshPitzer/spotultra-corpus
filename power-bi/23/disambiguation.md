---
plane: PowerBI
spotultra_id: "23"
operation_id: Dataflows_ExportDataflowAsAdmin
capability: tenant-inventory-audit/admin-dataflows/export
method: GET
path: /v1.0/myorg/admin/dataflows/{dataflowId}/export
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 23 — Dataflows_ExportDataflowAsAdmin

## Commonly confused with

### PowerBI 21 — Dataflows_GetDataflowsAsAdmin

This lists all dataflows in the tenant, not one dataflow's exported definition.

Choose PowerBI 21 when: you need the tenant-wide list of dataflows, not the full definition of any one of them.
Choose this operation when: you already know a dataflow's ID and need its full model definition exported.

### PowerBI 22 — Dataflows_GetDataflowDatasourcesAsAdmin

This lists this dataflow's data sources rather than exporting its full model/definition.

Choose PowerBI 22 when: you already know a dataflow's ID and need only the data sources it connects to.
Choose this operation when: you already know a dataflow's ID and need its complete model definition exported.
