---
plane: Fabric
spotultra_id: "225"
operation_id: Items_DiscoverDataflowParameters
capability: dataflows/dataflow-parameters/discover
method: GET
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}/parameters
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 225 — Items_DiscoverDataflowParameters

## Spec source

`tools/sources/authoring/dataflows/actions/dataflow-parameters.json` — the operation located by `"x-spotultra-spotultra-id": "225"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/dataflows/actions/dataflow-parameters.json` (spec record)

Summary: "Retrieves all parameters defined in the specified Dataflow." (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/parameters"]["get"].summary`)
Permissions: "The caller must have read permissions for the dataflow." (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/parameters"]["get"].description`)
Required Delegated Scopes: "Dataflow.Read.All or Dataflow.ReadWrite.All or Item.Read.All or Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/parameters"]["get"].description`)
URI parameters: `dataflowId` (path, required, uuid) — "The Dataflow ID." (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/parameters"]["get"].parameters[1].description`); `workspaceId` (path, required, uuid) — "The workspace ID." (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/parameters"]["get"].parameters[0].description`); `continuationToken` (query, optional, string) — "A token for retrieving the next page of results." (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/parameters"]["get"].parameters[2].description`)
Responses: `200 OK` returns a `DataflowParameters` object described as "A list of Dataflow parameters," (`definitions["dataflow.DataflowParameters"].description`) containing a `value` array of typed parameter objects (Boolean, Date, DateTime, DateTimeZone, Duration, Integer, Number, String, Time) plus optional `continuationToken` and `continuationUri` fields for pagination. Each parameter object carries `name`, `description`, `isRequired`, `type`, and a type-specific `defaultValue` — described as "The value with which the parameter will be refreshed if none is provided when executing the dataflow." (`definitions["dataflow.DataflowStringParameter"].properties.defaultValue.description`)
`429 Too Many Requests` returns an `ErrorResponse` and states: "The service rate limit was exceeded. The server returns a `Retry-After` header indicating, in seconds, how long the client must wait before sending additional requests." (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/parameters"]["get"].responses["429"].description`)
Other status codes documented: "ItemNotFound - The requested item was not found" (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/parameters"]["get"].responses.default.description`) and "DataflowNotParametricError - The requested dataflow is not parametric." (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/parameters"]["get"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/dataflow/items/discover-dataflow-parameters

Microsoft Entra supported identities: User is supported; Service principal and Managed identities are also supported.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/parameters`, with an optional `continuationToken` query parameter for retrieving the next page of results.
The example response shows parameters of every supported type (String, Boolean, Integer, Number, DateTime, DateTimeZone, Date, Time, Duration), each with a `defaultValue`, confirming that discovered parameters include their current default/refresh values, not just names and types.

## Service behaviour

On 2026-12-28 (UTC), in a development tenant, a dataflow that was not parametric was refused with 400 `DataflowIsNotParametricError`. The spec copy names it `DataflowNotParametricError`. A parametric dataflow that had neither run nor had its changes applied was refused with 400 `DataflowNeverPublishedError`. A parameter whose record in the script had a `Description` was missing from a 200 answer.
