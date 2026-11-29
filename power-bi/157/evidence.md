---
plane: PowerBI
spotultra_id: "157"
operation_id: Dataflows_GetDataflowTransactions
capability: dataflows/dataflow-sub-resources/get-transactions
method: GET
path: /v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/transactions
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 157 — Dataflows_GetDataflowTransactions

## Spec source

`tools/sources/authoring/dataflows/actions/dataflow-sub-resources.json` — the operation located by `"x-spotultra-spotultra-id": "157"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/dataflows/actions/dataflow-sub-resources.json` (spec record)

Returns a list of transactions for the specified dataflow. (`paths["/v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/transactions"]["get"].summary`)
Required Scope: Dataflow.ReadWrite.All or Dataflow.Read.All. (`paths["/v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/transactions"]["get"].description`)
URI parameters: groupId (path, required, string uuid, "The workspace ID" (`paths["/v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/transactions"]["get"].parameters[0].description`)); dataflowId (path, required, string uuid, "The dataflow ID" (`paths["/v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/transactions"]["get"].parameters[1].description`)).
DataflowTransactions is an "Odata response wrapper for dataflow transactions" (`definitions["DataflowTransactions"].description`) with an `@odata.context` string field and a `value` array of DataflowTransaction objects.

### https://learn.microsoft.com/en-us/rest/api/power-bi/dataflows/get-dataflow-transactions

Request: GET https://api.powerbi.com/v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/transactions.
Response: 200 OK, body type DataflowTransactions.
DataflowTransaction fields: `id` (the transaction ID), `refreshType` (the type of refresh transaction), `startTime`, `endTime`, and `status`.
The sample response shows transaction entries identified by the always-present string `id`, with some entries also carrying the optional string `refreshType`.
