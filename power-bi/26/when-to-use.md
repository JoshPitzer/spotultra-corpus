---
plane: PowerBI
spotultra_id: "26"
operation_id: Datasets_GetDatasourcesAsAdmin
capability: tenant-inventory-audit/admin-datasets/datasources
method: GET
path: /v1.0/myorg/admin/datasets/{datasetId}/datasources
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 26 — Datasets_GetDatasourcesAsAdmin

## Use this when

- You're a tenant administrator and already know a dataset's ID, and need to see every data source it connects to, anywhere in the tenant.
- You need to confirm whether a dataset's data sources are bound to an on-premises data gateway, using the `gatewayId` field, without needing personal access to the dataset.
- You're checking a dataset's connection details, such as server and database, as part of a data-source governance review.
- You need to identify which gateway cluster's primary gateway a dataset's data sources are bound to, for a dataset anywhere in the organization.
- You're troubleshooting a refresh failure and need to confirm exactly which data sources a dataset depends on before checking gateway or credential configuration.
