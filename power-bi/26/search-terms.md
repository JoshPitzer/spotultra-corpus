---
plane: PowerBI
spotultra_id: "26"
operation_id: Datasets_GetDatasourcesAsAdmin
capability: tenant-inventory-audit/admin-datasets/datasources
method: GET
path: /v1.0/myorg/admin/datasets/{datasetId}/datasources
host: api.powerbi.com
is_write: false
document: search-terms
---

# PowerBI 26 — Datasets_GetDatasourcesAsAdmin

## Search terms

1. list the data sources for this dataset as a tenant administrator
2. check which gateway a dataset's data source is bound to
3. admin view of a dataset's connection details
4. find the server and database behind a specific dataset
5. audit dataset data source dependencies before a gateway change
6. tenant admin lookup of dataset connection strings
7. identify cloud versus on-premises sources for a dataset
8. review a dataset's data source footprint
9. get datasourceId and gatewayId for a dataset
10. troubleshoot a dataset refresh by checking its data sources
