---
plane: PowerBI
spotultra_id: "22"
operation_id: Dataflows_GetDataflowDatasourcesAsAdmin
capability: tenant-inventory-audit/admin-dataflows/datasources
method: GET
path: /v1.0/myorg/admin/dataflows/{dataflowId}/datasources
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 22 — Dataflows_GetDataflowDatasourcesAsAdmin

## Commonly confused with

### PowerBI 21 — Dataflows_GetDataflowsAsAdmin

This lists all dataflows in the tenant, not one dataflow's data sources.

Choose PowerBI 21 when: you need the tenant-wide list of dataflows, not the data sources behind any one of them.
Choose this operation when: you already know a dataflow's ID and need the data sources it connects to.

### PowerBI 23 — Dataflows_ExportDataflowAsAdmin

This exports this dataflow's full model/definition to a JSON file, not its list of data sources.

Choose PowerBI 23 when: you already know a dataflow's ID and need its complete model definition exported.
Choose this operation when: you already know a dataflow's ID and need only the data sources it connects to.
