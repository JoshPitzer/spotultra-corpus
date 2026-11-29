---
plane: PowerBI
spotultra_id: "89"
operation_id: DataflowStorageAccounts_GetDataflowStorageAccounts
capability: dataflows/dataflow-storage-accounts/list
method: GET
path: /v1.0/myorg/dataflowStorageAccounts
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 89 — DataflowStorageAccounts_GetDataflowStorageAccounts

## Spec source

`tools/sources/authoring/dataflows/actions/dataflow-storage-accounts.json` — the operation located by `"x-spotultra-spotultra-id": "89"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/dataflows/actions/dataflow-storage-accounts.json` (spec record)

"Returns a list of dataflow storage accounts that the user has access to." (`paths["/v1.0/myorg/dataflowStorageAccounts"]["get"].summary`)
Required Scope: "StorageAccount.Read.All or StorageAccount.ReadWrite.All" (`paths["/v1.0/myorg/dataflowStorageAccounts"]["get"].description`)
`DataflowStorageAccount` fields: `id` (uuid, "The Power BI dataflow storage account ID" (`definitions["DataflowStorageAccount"].properties.id.description`)), `name` (string, "The Power BI dataflow storage account name" (`definitions["DataflowStorageAccount"].properties.name.description`)), `isEnabled` (boolean, "Whether workspaces can be assigned to this storage account" (`definitions["DataflowStorageAccount"].properties.isEnabled.description`)).

### https://learn.microsoft.com/en-us/rest/api/power-bi/dataflow-storage-accounts/get-dataflow-storage-accounts

Interface: `GET https://api.powerbi.com/v1.0/myorg/dataflowStorageAccounts` — no parameters.
Responses: 200 OK returns a `DataflowStorageAccounts` object.
`DataflowStorageAccounts` fields: `@odata.context` (string) and `value` (an array of `DataflowStorageAccount`).
Sample request: `GET https://api.powerbi.com/v1.0/myorg/dataflowStorageAccounts` returns a 200 response whose `value` array holds `DataflowStorageAccount` objects with `id` (string, uuid) and `isEnabled` (boolean), both always present, and an optional `name` (string).
