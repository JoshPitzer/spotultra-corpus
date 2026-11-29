---
plane: PowerBI
spotultra_id: "157"
operation_id: Dataflows_GetDataflowTransactions
capability: dataflows/dataflow-sub-resources/get-transactions
method: GET
path: /v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/transactions
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 157 — Dataflows_GetDataflowTransactions

## 1. Checking whether last night's refresh succeeded

A workspace owner wants to know if a dataflow that's supposed to refresh overnight actually completed. They pull the dataflow's transaction list to see the most recent entry's status, start time, and end time, confirming whether the run finished cleanly or is still showing as failed or in progress.

## 2. Building a dataflow health dashboard

An analytics team wants a simple view showing recent activity for each dataflow in a workspace. For each dataflow, they retrieve its transaction list and surface the latest status and refresh type so viewers can spot dataflows that haven't run recently or that keep failing.

## 3. Investigating a slow or stuck refresh

A user reports that a dataflow refresh seems to be taking unusually long. Someone investigating pulls the transaction history for that dataflow to compare the current run's start time and status against past runs' durations, helping decide whether the run is genuinely stuck.
