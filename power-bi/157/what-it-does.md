---
plane: PowerBI
spotultra_id: "157"
operation_id: Dataflows_GetDataflowTransactions
capability: dataflows/dataflow-sub-resources/get-transactions
method: GET
path: /v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/transactions
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 157 — Dataflows_GetDataflowTransactions

## Operation

GET `/v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/transactions` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the list of transactions recorded for a specific dataflow inside a workspace. A transaction represents one run against the dataflow — for example, a refresh — and is identified by a transaction ID.

Each transaction entry can report a refresh type (such as an on-demand refresh), a start time, an end time, and a status, so a caller can see when a dataflow last ran and how that run went, alongside the historical runs before it.

The operation is a simple read: it takes the workspace ID and dataflow ID as path parameters and returns the transaction history for that one dataflow. It does not start, cancel, or otherwise change any transaction — it only reports on ones already recorded.

## What it returns or changes

The response is an OData-wrapped list (`value`) of dataflow transaction objects. Each object may include: `id` (the transaction ID), `refreshType` (the kind of refresh transaction, for example on-demand), `startTime`, `endTime`, and `status`. There are no optional request parameters beyond the workspace and dataflow identifiers in the path — nothing about the response shape is configurable by the caller.

## Who can call it and at what scope

Results are scoped to the single dataflow named by `dataflowId` within the workspace named by `groupId` — this is not a tenant-wide listing. The caller needs the `Dataflow.ReadWrite.All` or `Dataflow.Read.All` delegated scope. The spec and documentation describe this as a standard delegated-permission call; no admin-only role or tenant-wide administrative scope is required.

## Limitations

None stated.
