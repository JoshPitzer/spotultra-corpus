---
plane: Fabric
spotultra_id: "893"
operation_id: BackgroundJobs_RunOnDemandCustomLivePool
capability: spark/environment/run-on-demand-custom-live-pool
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/jobs/runCustomLivePool/instances
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 893 — BackgroundJobs_RunOnDemandCustomLivePool

## Operation

POST `/v1/workspaces/{workspaceId}/environments/{environmentId}/jobs/runCustomLivePool/instances` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Starts the custom Spark live pool of a Fabric environment now, rather than waiting for a schedule. The run provisions and warms the pool from the environment's currently published Spark settings and libraries. The call takes no request body.

Because it uses the published configuration, changes still in the environment's staging area are not used until they are published (fabric/264).

## What it returns or changes

The call starts a live pool job and creates a job instance. It returns 202 with a `Location` header (the URL of the job instance) and a `Retry-After` header giving the seconds to wait before the first status check. The MCP follows the run by reading the job instance the `Location` names through the generic job scheduler (fabric/368) until its status is `Completed`, `Deduped`, `Failed` or `Cancelled`; the environment's pool activation history (fabric/776) shows the same run from the pool's side.

## Who can call it and at what scope

The effect is scoped to one environment in one workspace. The caller needs execute permission on the environment item. Required delegated scopes: Environment.Execute.All or Item.Execute.All. Users, service principals and managed identities are all supported.

## Limitations

Documented errors include `MissingMinimalPermissions`, `InvalidJobType`, `TooManyRequestsForJobs` (too many on-demand job requests) and `ItemNotFound`. The service enforces a rate limit and returns 429 with a `Retry-After` header, in seconds, when it is exceeded. No preview or beta status is stated.
