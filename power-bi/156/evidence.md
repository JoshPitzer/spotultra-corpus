---
plane: PowerBI
spotultra_id: "156"
operation_id: Dataflows_RefreshDataflow
capability: dataflows/refresh-dataflow/refresh
method: POST
path: /v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/refreshes
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 156 — Dataflows_RefreshDataflow

## Spec source

`tools/sources/authoring/dataflows/actions/refresh-dataflow.json` — the operation located by `"x-spotultra-spotultra-id": "156"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/dataflows/actions/refresh-dataflow.json` (spec record)

"Triggers a refresh for the specified dataflow." (`paths["/v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/refreshes"]["post"].summary`)
"Supported email notification options are MailOnFailure and NoNotification. MailOnCompletion isn't supported." (`paths["/v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/refreshes"]["post"].description`)
Permissions: "This API call can be called by a service principal profile. For more information see: Service principal profiles in Power BI Embedded." (`paths["/v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/refreshes"]["post"].description`)
Required Scope: "Dataflow.ReadWrite.All" (`paths["/v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/refreshes"]["post"].description`)
Interface: `POST https://api.powerbi.com/v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/refreshes`, with an optional `processType` query parameter ("Type of refresh process to use," (`paths["/v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/refreshes"]["post"].parameters[3].description`) values `default` or `processFull`).
`groupId` (path, required, uuid): "The workspace ID." (`paths["/v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/refreshes"]["post"].parameters[0].description`) `dataflowId` (path, required, uuid): "The dataflow ID." (`paths["/v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/refreshes"]["post"].parameters[1].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/dataflows/refresh-dataflow

Request body: a `RefreshRequest` with a required `notifyOption` (`NoNotification`, `MailOnFailure`, or `MailOnCompletion` in the enum, though the description states `MailOnCompletion` isn't actually supported for this call).
Responses: 200 OK.
Sample request: `POST .../groups/{groupId}/dataflows/{dataflowId}/refreshes` with the optional `processType` query parameter and a body carrying the required `notifyOption` string, returning a 200 response.
