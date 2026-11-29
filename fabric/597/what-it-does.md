---
plane: Fabric
spotultra_id: "597"
operation_id: CustomPools_ListWorkspaceCustomPools
capability: spark/custom-pools/list
method: GET
path: /v1/workspaces/{workspaceId}/spark/pools
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 597 — CustomPools_ListWorkspaceCustomPools

## Operation

GET `/v1/workspaces/{workspaceId}/spark/pools` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation lists every Spark custom pool defined in a given Fabric workspace, and with them the workspace's built-in Starter Pool, which it returns with the all-zeros ID. The caller supplies the workspace ID, and the service returns each pool's configuration: its identity, its node family and size, and its autoscale and dynamic executor allocation settings. The list includes the built-in "Starter Pool" that ships with the workspace alongside any custom pools that have been created.

Results can span multiple pages: when more pools remain than fit in a single response, the response includes a continuation token and URI that the caller passes back to retrieve the next batch.

## What it returns or changes

The response is a `value` array of pool objects, each with: `id` (the pool's uuid), `name`, `type` (`Workspace`-level or `Capacity`-level pool), `nodeFamily`, `nodeSize`, `autoScale` (whether autoscale is enabled and its min/max node counts), and `dynamicExecutorAllocation` (whether it's enabled and its min/max executor counts). When the result set is paginated, the response also includes `continuationToken` and `continuationUri` for fetching subsequent pages via the `continuationToken` query parameter. Nothing is changed by calling this operation.

## Who can call it and at what scope

The result is scoped to the single workspace identified by `workspaceId` — it lists only that workspace's pools, not pools in any other workspace. The caller must have viewer or higher workspace role. The required delegated scopes are `Workspace.Read.All` or `Workspace.ReadWrite.All`. Supported identities are user, service principal, and managed identity.

## Limitations

The service enforces a rate limit; a 429 response includes a `Retry-After` header. The documented error condition `UnknownError` covers unspecified failures. Results are paginated via a continuation token when the pool list is large. No preview/beta flag is stated.
