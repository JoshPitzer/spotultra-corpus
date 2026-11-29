---
plane: PowerBI
spotultra_id: "154"
operation_id: Dataflows_GetDataflowDataSources
capability: dataflows/dataflow-sub-resources/get-datasources
method: GET
path: /v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/datasources
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 154 — Dataflows_GetDataflowDataSources

## Spec source

`tools/sources/authoring/dataflows/actions/dataflow-sub-resources.json` — the operation located by `"x-spotultra-spotultra-id": "154"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/dataflows/actions/dataflow-sub-resources.json` (spec record)

Returns a list of data sources for the specified dataflow. (`paths["/v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/datasources"]["get"].summary`)
Permissions: this API call can be called by a service principal profile. (`paths["/v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/datasources"]["get"].description`)
Required Scope: Dataflow.ReadWrite.All or Dataflow.Read.All. (`paths["/v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/datasources"]["get"].description`)
URI parameters: dataflowId (path, required, string uuid, "The dataflow ID" (`paths["/v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/datasources"]["get"].parameters[1].description`)); groupId (path, required, string uuid, "The workspace ID" (`paths["/v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/datasources"]["get"].parameters[0].description`)).
Datasources is "The OData response wrapper for a Power BI data source collection" (`definitions["Datasources"].description`) with an `@odata.context` string and a `value` array of Datasource objects.

### https://learn.microsoft.com/en-us/rest/api/power-bi/dataflows/get-dataflow-data-sources

Request: GET https://api.powerbi.com/v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/datasources
Response: 200 OK returns a Datasources object.
Datasource fields: `connectionDetails` is a `DatasourceConnectionDetails` object and `datasourceType` a string. `datasourceId` and `gatewayId` are uuids that stay empty unless the data source is bound to a gateway; for a gateway cluster, `gatewayId` points at the primary gateway. `connectionString` and `name` are both deprecated and apply to DirectQuery only.
Sample response shows a `value` array of datasource entries, each with a string `datasourceType` and `connectionDetails` string members (for example `server` and `database`, or `url`) that vary with the data source type.
