---
plane: PowerBI
spotultra_id: "150"
operation_id: Dataflows_CancelDataflowTransaction
capability: dataflows/cancel-dataflow-transaction/cancel-transaction
method: POST
path: /v1.0/myorg/groups/{groupId}/dataflows/transactions/{transactionId}/cancel
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 150 — Dataflows_CancelDataflowTransaction

## Operation

POST `/v1.0/myorg/groups/{groupId}/dataflows/transactions/{transactionId}/cancel` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation attempts to cancel a specified dataflow refresh transaction that is in progress. Given a workspace ID and a transaction ID, it marks that transaction for cancellation and reports back the outcome — whether the cancellation was successfully marked, the transaction had already concluded before the cancel request arrived, the transaction ID was not found, or the request was invalid. The transaction ID identifies a specific refresh run of a dataflow, not the dataflow itself.

## What it returns or changes

This is a write: it changes the state of an in-progress dataflow refresh transaction by attempting to mark it as canceled. The response is a `DataflowTransactionStatus` object containing `transactionId` (echoing the transaction identified) and `status`, one of `successfullyMarked` (the cancellation was accepted), `alreadyConcluded` (the transaction had already finished), `notFound` (no such transaction exists), or `invalid`. Because it only "attempts" cancellation, a `successfullyMarked` status confirms the cancel request was accepted, not necessarily that the transaction stopped immediately.

## Who can call it and at what scope

Effects are scoped to the single transaction identified by `groupId` and `transactionId`, not tenant-wide. It requires the `Dataflow.ReadWrite.All` delegated scope. The documentation does not state which identities (user, service principal, managed identity) are supported for this specific call.

## Limitations

None stated.
