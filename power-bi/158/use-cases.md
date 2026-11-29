---
plane: PowerBI
spotultra_id: "158"
operation_id: Dataflows_GetUpstreamDataflowsInGroup
capability: dataflows/dataflow-sub-resources/get-upstream-dataflows
method: GET
path: /v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/upstreamDataflows
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 158 — Dataflows_GetUpstreamDataflowsInGroup

## 1. Planning a safe refresh order

A workspace owner is about to trigger refreshes across several linked dataflows and wants to make sure they run in the right order. Before refreshing a given dataflow, they check its upstream dataflows so they know which ones must finish first.

## 2. Checking dependencies before deleting a dataflow

An analyst is cleaning up unused dataflows in a workspace and wants to be sure a candidate for deletion isn't quietly depended on by something else. They pull its upstream list to confirm what it currently relies on before removing it.

## 3. Diagnosing a broken downstream dataflow

A dataflow is producing unexpected or missing data, and the person investigating suspects the problem started further up the chain. They retrieve the dataflow's upstream dataflows to identify which dataflow to check next.
