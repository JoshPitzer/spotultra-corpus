---
plane: Fabric
spotultra_id: "843"
operation_id: Activations_QueryActivations
capability: reflexes/reflex/query-activations
method: POST
path: /v1/workspaces/{workspaceId}/reflexes/{reflexId}/queryActivations
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 843 — Activations_QueryActivations

## Operation

POST `/v1/workspaces/{workspaceId}/reflexes/{reflexId}/queryActivations` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Runs a KQL query against the activation records of a Reflex (Activator) item and returns the results as tables.

The body has one member, `query`. It accepts standard KQL data queries such as table queries, `union`, filtering and aggregation, plus only two management commands: `.show tables` and `.show table {tableName} cslschema`. Wildcard `union` (for example `union *`) is not allowed.

## What it returns or changes

A read. The 200 response has `tables`, one per statement in source order. Each table has `tableName` (`PrimaryResult` for a standard query), `columns` (each with `columnName` and `columnType`, such as `String`, `DateTime`, `Long` or `Dynamic`) and `rows`, arrays of values aligned with the columns.

## Who can call it and at what scope

Scoped to one Reflex item in one workspace. The caller needs read permission on the Reflex. Delegated scopes: Reflex.Read.All, Reflex.ReadWrite.All, Item.Read.All or Item.ReadWrite.All. Supported identities: user, service principal and managed identity.

## Limitations

The query text can be at most 1,048,576 characters (`QueryTooLong`), and queries may time out after about 30 seconds (`QueryTimeout`). Other errors include `InvalidQuery`, `DisallowedQueryConstruct`, `MalformedRuleId`, `RuleNotFound`, `ItemNotFound` and `ResultTooLarge`. No throttling limit is stated.
