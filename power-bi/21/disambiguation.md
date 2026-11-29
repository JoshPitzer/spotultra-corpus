---
plane: PowerBI
spotultra_id: "21"
operation_id: Dataflows_GetDataflowsAsAdmin
capability: tenant-inventory-audit/admin-dataflows/list
method: GET
path: /v1.0/myorg/admin/dataflows
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 21 — Dataflows_GetDataflowsAsAdmin

## Commonly confused with

### PowerBI 22 — Dataflows_GetDataflowDatasourcesAsAdmin

This lists the data sources used by one specific dataflow, not the tenant's dataflow inventory.

Choose PowerBI 22 when: you already know a dataflow's ID and need the data sources it connects to.
Choose this operation when: you need the list of all dataflows in the tenant.

### PowerBI 23 — Dataflows_ExportDataflowAsAdmin

This exports one dataflow's underlying model/definition to a JSON file, not the tenant's dataflow inventory.

Choose PowerBI 23 when: you already know a dataflow's ID and need its full model definition exported.
Choose this operation when: you need the list of all dataflows in the tenant.
