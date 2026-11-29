---
plane: PowerBI
spotultra_id: "150"
operation_id: Dataflows_CancelDataflowTransaction
capability: dataflows/cancel-dataflow-transaction/cancel-transaction
method: POST
path: /v1.0/myorg/groups/{groupId}/dataflows/transactions/{transactionId}/cancel
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 150 — Dataflows_CancelDataflowTransaction

## Use this when

- A dataflow refresh is running far longer than expected and you want to stop it.
- You triggered a refresh by mistake and want to cancel it before it finishes.
- A dataflow refresh is consuming capacity resources needed elsewhere and you need to free them up.
- You need to confirm whether a specific refresh transaction has already concluded or is still cancellable.
- You want to stop an in-progress refresh that was started against data known to be bad or incomplete.
