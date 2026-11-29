---
plane: PowerBI
spotultra_id: "150"
operation_id: Dataflows_CancelDataflowTransaction
capability: dataflows/cancel-dataflow-transaction/cancel-transaction
method: POST
path: /v1.0/myorg/groups/{groupId}/dataflows/transactions/{transactionId}/cancel
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 150 — Dataflows_CancelDataflowTransaction

## 1. Stopping a runaway dataflow refresh

A dataflow refresh has been running for hours, well beyond its usual duration, and is tying up capacity that other workloads need. Canceling the transaction by its ID attempts to stop the stuck refresh and free up the resources it was using.

## 2. Undoing an accidental refresh trigger

Someone triggers a manual refresh on a large dataflow by mistake, right before realizing the source data isn't ready yet. Canceling that transaction immediately attempts to halt the refresh before it processes and loads incomplete data.

## 3. Confirming whether a refresh can still be stopped

Before escalating a stuck-looking refresh, an administrator wants to know if it has actually already finished. Calling this operation returns a status of `alreadyConcluded` if the transaction has already ended, or `successfullyMarked` if the cancellation was accepted, settling the question either way.
