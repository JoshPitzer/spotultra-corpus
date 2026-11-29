---
plane: PowerBI
spotultra_id: "22"
operation_id: Dataflows_GetDataflowDatasourcesAsAdmin
capability: tenant-inventory-audit/admin-dataflows/datasources
method: GET
path: /v1.0/myorg/admin/dataflows/{dataflowId}/datasources
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 22 — Dataflows_GetDataflowDatasourcesAsAdmin

## Use this when

- You're a tenant administrator and already know a dataflow's ID, and need to see every data source it connects to, anywhere in the tenant.
- You need to confirm whether a dataflow's data sources are bound to an on-premises data gateway, using the `gatewayId` field, without needing personal access to the dataflow.
- You're checking a dataflow's connection details, such as server and database, as part of a data-source governance review.
- You want to confirm a deleted data source still shows up in a dataflow's source list, for an audit of historical connections.
- You need to identify which gateway cluster's primary gateway a dataflow's data sources are bound to, for a dataflow anywhere in the organization.
