---
plane: Fabric
spotultra_id: "715"
operation_id: Items_CreatePlan
capability: plans/plans/create-plan
method: POST
path: /v1/workspaces/{workspaceId}/plans
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---
# Fabric 715 — Items_CreatePlan

## Operation

POST `/v1/workspaces/{workspaceId}/plans` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new plan in the specified workspace. It supports long-running
operations: the request can complete synchronously (201) or be accepted and completed
asynchronously (202).

## What it returns or changes

On synchronous success (201) the response body is the created `Plan` object. On an accepted
asynchronous request (202) the response carries `Location`, `x-ms-operation-id`, and
`Retry-After` tracking headers.

## Who can call it and at what scope

The request is scoped to one workspace; the caller must have contributor-level or higher
permission there. Both user identities and service principal or managed identities are
supported.

## Limitations

With the first plan of a workspace, Fabric makes a SQL database there (`__fabric_plan_sys`), which
all plans of the workspace share and which stays after the last plan is deleted. It takes one of
the active SQL databases the capacity allows, three on a trial capacity. When none is free, the
create is refused with `SqlDatabasePerCapacityLimitReached`. The service enforces a rate limit; when
exceeded, it returns HTTP 429 with a `Retry-After` header.
