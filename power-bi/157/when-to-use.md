---
plane: PowerBI
spotultra_id: "157"
operation_id: Dataflows_GetDataflowTransactions
capability: dataflows/dataflow-sub-resources/get-transactions
method: GET
path: /v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/transactions
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 157 — Dataflows_GetDataflowTransactions

## Use this when

- You want to see the history of runs for a specific dataflow, including when each one started and ended.
- You need to check whether a dataflow's most recent refresh succeeded, failed, or is still in progress.
- You're troubleshooting a dataflow and want to know how long recent transactions took, or whether recent runs were on-demand or scheduled.
- You want a list of transaction IDs for a dataflow so you can look up or reference a specific run.
- You're building a status or health view for a dataflow and need its recent transaction history as the underlying data.
- You want to confirm that a dataflow actually ran recently, and what kind of refresh triggered that run.
