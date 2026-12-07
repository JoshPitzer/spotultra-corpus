---
plane: PowerBI
spotultra_id: "154"
operation_id: Dataflows_GetDataflowDataSources
capability: dataflows/dataflow-sub-resources/get-datasources
method: GET
path: /v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/datasources
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 154 — Dataflows_GetDataflowDataSources

## Operation

GET `/v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/datasources` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the list of data sources that a specific dataflow's queries reference. Given a workspace ID and a dataflow ID, it reports each distinct source the dataflow's Power Query logic connects to, such as a SQL database, an OData feed, or another connector type. Microsoft documents these fields as deprecated: `value[].name`, `value[].connectionString` in the response (marked deprecated and available only for DirectQuery).

Each entry in the result identifies the kind of source (datasourceType), the connection details for that source (for example a server and database, or a URL), and — when the source is bound to a gateway — the gateway ID and the data source ID Power BI uses to track that binding. A source that is not bound to a gateway has an empty gatewayId and datasourceId.

This is a read-only inventory of what the dataflow connects to; it does not report refresh history or dependency relationships to other dataflows.

## What it returns or changes

The response is an OData-wrapped collection: an `@odata.context` string plus a `value` array of data source objects. Each object may include datasourceType, connectionDetails (fields such as server, database, url, domain, account, or path depending on the source kind), gatewayId, and datasourceId. Two deprecated fields, name and connectionString, are reported only for DirectQuery sources. This operation takes no optional parameters beyond the required workspaceId and dataflowId path values, and it changes no tenant state.

## Who can call it and at what scope

Results are scoped to the specific dataflow named in the request; the caller sees only that dataflow's data sources, not a tenant-wide inventory. The call requires the Dataflow.ReadWrite.All or Dataflow.Read.All delegated scope, and the caller must otherwise have access to the workspace and dataflow being queried. It can be called by a user identity or by a service principal profile.

## Limitations

None stated.
