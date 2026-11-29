---
plane: PowerBI
spotultra_id: "289"
operation_id: api.powerbi.com.power-bi.datasets.executedaxqueries
capability: semantic-models/dataset-queries/execute-dax-queries
method: POST
path: /v1.0/myorg/datasets/{datasetId}/executeDaxQueries
host: api.powerbi.com
is_write: false
document: what-it-does
---
# PowerBI 289 — api.powerbi.com.power-bi.datasets.executedaxqueries

## Operation

POST `/v1.0/myorg/datasets/{datasetId}/executeDaxQueries` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation executes a Data Analysis Expressions (DAX) query against a dataset that resides
in My workspace, returning the result as a binary Apache Arrow IPC stream
(`application/vnd.apache.arrow.stream`) rather than a JSON result set. It is the Arrow-streaming
counterpart of `executeQueries` (power-bi/104): it accepts the identical DAX query request shape
but returns binary Arrow output. It is a non-mutating read.

## What it returns or changes

The response is a 200 binary stream in Apache Arrow IPC format, carrying the DAX query's result.
It is never inlined into the agent-facing form; this MCP relays it through the private artifact
sink policy instead, bounded at a 1 GiB application ceiling.

## Who can call it and at what scope

The request is scoped to one dataset residing in My workspace. Both user identities and service
principal or managed identities are supported.

## Limitations

One query per API call; one table request per query. Datasets hosted in Azure Analysis Services,
or with a live connection to an on-premises Azure Analysis Services model, are not supported.
Only DAX queries are supported — MDX, INFO functions, and DMV queries are not.
