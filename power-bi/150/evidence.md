---
plane: PowerBI
spotultra_id: "150"
operation_id: Dataflows_CancelDataflowTransaction
capability: dataflows/cancel-dataflow-transaction/cancel-transaction
method: POST
path: /v1.0/myorg/groups/{groupId}/dataflows/transactions/{transactionId}/cancel
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 150 — Dataflows_CancelDataflowTransaction

## Spec source

`tools/sources/authoring/dataflows/actions/cancel-dataflow-transaction.json` — the operation located by `"x-spotultra-spotultra-id": "150"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/dataflows/actions/cancel-dataflow-transaction.json` (spec record)

"Attempts to cancel the specified transactions." (`paths["/v1.0/myorg/groups/{groupId}/dataflows/transactions/{transactionId}/cancel"]["post"].summary`)
Required Scope: "Dataflow.ReadWrite.All" (`paths["/v1.0/myorg/groups/{groupId}/dataflows/transactions/{transactionId}/cancel"]["post"].description`)
`groupId` (path, required, uuid): "The workspace ID." (`paths["/v1.0/myorg/groups/{groupId}/dataflows/transactions/{transactionId}/cancel"]["post"].parameters[0].description`) `transactionId` (path, required, string): "The transaction ID." (`paths["/v1.0/myorg/groups/{groupId}/dataflows/transactions/{transactionId}/cancel"]["post"].parameters[1].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/dataflows/cancel-dataflow-transaction

Interface: `POST https://api.powerbi.com/v1.0/myorg/groups/{groupId}/dataflows/transactions/{transactionId}/cancel`.
Responses: 200 OK returns a `DataflowTransactionStatus` object.
`DataflowTransactionStatus` fields: `transactionId` (string) and `status`, an enum of `alreadyConcluded`, `invalid`, `notFound`, `successfullyMarked`.
Sample request: `POST .../groups/{groupId}/dataflows/transactions/{transactionId}/cancel` returns a 200 response carrying the string `transactionId` and the `status` enum member. In the documented sample, the transaction ID is an opaque composite string built around a timestamp rather than a plain GUID, and the contract types the `transactionId` path parameter as a string with no uuid format.
