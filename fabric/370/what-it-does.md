---
plane: Fabric
spotultra_id: "370"
operation_id: JobScheduler_RunOnDemandItemJob
capability: fabric-jobs/item-jobs/run
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/instances
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
note: Notebook: a parameter without a cell tagged `parameters` is ignored and the run still completes. Send none to a notebook in SQL: it makes the run fail or is ignored. fabric/514 returns the exit value. Pipeline: when the run fails, fabric/928 lists its activities with the error of each; it takes the job instance ID of the run. For a failed run, an empty list means that Fabric refused it before its first activity. Dataflow: `Execute` runs it and `ApplyChanges` applies its changes. Copy job: `jobType` is `Execute`. Spark job definition: `jobType` is `sparkjob`. Why a Spark run failed is in its driver log: fabric/929 for a notebook, 930 for a Spark job definition. For table maintenance it may be in that of fabric/931.
---

# Fabric 370 — JobScheduler_RunOnDemandItemJob

## Operation

POST `/v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/instances` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation triggers an on-demand, immediate run of a job for a specific item, identified by the workspace ID, item ID, and job type. Rather than waiting for a scheduled trigger, this starts a new job instance right away.

The request body is optional. It may include `executionData`, fixed static data defined by the specific item job type, and `parameters`, a list of per-run, user-defined inputs that tailor that particular invocation. The `parameters` property is not broadly supported across all item and job types; if unsupported, the API returns a `FeatureNotAvailable` error. A pipeline and a notebook take their parameters in `executionData` instead: a pipeline as `{"parameters": {"<name>": "<value>"}}`, a notebook as `{"parameters": {"<name>": {"value": "<value>", "type": "string"}}}`. The URL includes the job type as part of the path; for backward compatibility, invoking it with the job type as a query parameter instead is still supported.

## What it returns or changes

This changes tenant state: it starts a new job instance for the item. A successful call returns a 202 Accepted with a `Location` header pointing to the URL of the newly created job instance resource, and a `Retry-After` header indicating how long the client should wait before first polling the job's status. There is no response body.

## Who can call it and at what scope

The effect is scoped to the specific item the caller has access to, not tenant-wide: the caller needs the appropriate delegated Item execute scope for that item. Required delegated scopes are Item.Execute.All (generic) or the item-type-specific equivalent such as Notebook.Execute.All. Supported identities are user, service principal, and managed identity.

## Limitations

The `parameters` request property is not broadly supported for every item type or job type; an unsupported combination returns `FeatureNotAvailable`. A pipeline run is refused that way. A notebook run accepts the list and drops it without an error. The operations of a digital twin builder flow cannot be started here: `ExecuteOperations` is refused with `InvalidJobType`. The service enforces a rate limit; a 429 response includes a `Retry-After` header indicating how long to wait before retrying. Common errors: `InsufficientPrivileges` — the caller lacks sufficient permissions to run the job instance; `InvalidJobType` — the requested job type is invalid; `TooManyRequestsForJobs` — the caller requests too many on-demand job requests; `ItemNotFound` — the requested item ID was not found.
