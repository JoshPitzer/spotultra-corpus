---
plane: PowerBI
spotultra_id: "154"
operation_id: Dataflows_GetDataflowDataSources
capability: dataflows/dataflow-sub-resources/get-datasources
method: GET
path: /v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/datasources
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 154 — Dataflows_GetDataflowDataSources

## Use this when

- You need to know which databases, feeds, or systems a dataflow actually pulls data from.
- You're auditing a dataflow before a gateway migration and need the exact list of connections it depends on.
- You want to confirm whether a dataflow's sources are bound to an on-premises data gateway, and which gateway.
- You're troubleshooting a broken refresh and want to check what data sources the dataflow is configured to reach.
- You need the connection details (server, database, URL) behind a dataflow so you can validate credentials or network access.
- You're documenting data lineage and need a definitive list of a dataflow's upstream external sources.
