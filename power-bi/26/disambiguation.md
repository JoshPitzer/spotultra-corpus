---
plane: PowerBI
spotultra_id: "26"
operation_id: Datasets_GetDatasourcesAsAdmin
capability: tenant-inventory-audit/admin-datasets/datasources
method: GET
path: /v1.0/myorg/admin/datasets/{datasetId}/datasources
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 26 — Datasets_GetDatasourcesAsAdmin

## Commonly confused with

### PowerBI 25 — Datasets_GetDatasetsAsAdmin

This lists all datasets in the tenant, not one dataset's data sources.

Choose PowerBI 25 when: you need the tenant-wide list of datasets, not the data sources behind any one of them.
Choose this operation when: you already know a dataset's ID and need the data sources it connects to.
