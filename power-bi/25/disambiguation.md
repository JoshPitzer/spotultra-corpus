---
plane: PowerBI
spotultra_id: "25"
operation_id: Datasets_GetDatasetsAsAdmin
capability: tenant-inventory-audit/admin-datasets/list
method: GET
path: /v1.0/myorg/admin/datasets
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 25 — Datasets_GetDatasetsAsAdmin

## Commonly confused with

### PowerBI 26 — Datasets_GetDatasourcesAsAdmin

This lists the data sources used by one specific dataset, not the tenant's dataset inventory.

Choose PowerBI 26 when: you already know a dataset's ID and need the data sources it connects to.
Choose this operation when: you need the list of all datasets in the tenant.
