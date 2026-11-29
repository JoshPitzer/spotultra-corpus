---
plane: Fabric
spotultra_id: "613"
operation_id: LivySessions_List_Livy_Sessions_(beta)
capability: spark/spark-job-definition-livy-sessions/list
method: GET
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/livySessions?beta=true
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 613 — LivySessions_List_Livy_Sessions_(beta)

## Operation

GET `/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/livySessions?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the list of Livy sessions belonging to one specific Spark Job Definition item, identified by `workspaceId` and `sparkJobDefinitionId`, using the beta (pre-release) contract. As with the stable version, each returned entry corresponds to one run attempt of that particular item, not sessions from any other item in the workspace. Callers reach this beta contract by setting the `beta` query parameter to `true`.

Beyond what the stable version offers, this beta contract accepts additional query parameters that filter the returned sessions: `submittedDateTime` and `endDateTime` to bound the listing to a time window, `state` to filter by session outcome (for example, InProgress, Succeeded, Failed, or Cancelled), and `submitter.Id` to filter to sessions submitted by a particular principal. The operation supports pagination through `continuationToken`.

This beta API is explicitly provided "for evaluation and development purposes only" and "is not recommended for production use." The spec and its cited documentation page state no deprecation date or replacement-version timeline for this operation.

## What it returns or changes

The response is a `LivySessions` object containing a `value` array of `LivySession` entries — the same response shape as the stable version, describing each run's `livyId`, `state`, `submitter`, timing fields, and compute sizing. This is a read operation: it does not change any tenant state.

## Who can call it and at what scope

Results are scoped to the single Spark Job Definition item identified in the request, not to the whole workspace or tenant. The caller must have read permissions for that spark job definition. The required delegated scopes are SparkJobDefinition.Read.All, SparkJobDefinition.ReadWrite.All, Item.Read.All, or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

This is a beta API "provided for evaluation and development purposes only" and "not recommended for production use." No deprecation date is stated for this operation. It supports pagination via `continuationToken`.
