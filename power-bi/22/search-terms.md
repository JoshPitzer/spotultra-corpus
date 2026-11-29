---
plane: PowerBI
spotultra_id: "22"
operation_id: Dataflows_GetDataflowDatasourcesAsAdmin
capability: tenant-inventory-audit/admin-dataflows/datasources
method: GET
path: /v1.0/myorg/admin/dataflows/{dataflowId}/datasources
host: api.powerbi.com
is_write: false
document: search-terms
---

# PowerBI 22 — Dataflows_GetDataflowDatasourcesAsAdmin

## Search terms

1. list the data sources for this dataflow as a tenant administrator
2. check which gateway a dataflow's data source is bound to
3. admin view of a dataflow's connection details
4. find the server and database behind a specific dataflow
5. see if a deleted data source still appears for a dataflow
6. audit dataflow data source dependencies before a gateway change
7. tenant admin lookup of dataflow connection strings
8. identify cloud versus on-premises sources for a dataflow
9. review a dataflow's data source footprint
10. get datasourceId and gatewayId for a dataflow
