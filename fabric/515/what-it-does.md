---
plane: Fabric
spotultra_id: "515"
operation_id: BackgroundJobs_RunOnDemandNotebook
capability: notebook/run/run
method: POST
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}/jobs/execute/instances?beta=false
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
note: A parameter needs a cell tagged `parameters`; without it, it is ignored and the run still completes. Spell it exactly as the variable: in plain Python another spelling was ignored too. Send none to a notebook in SQL: it makes the run fail or is ignored. fabric/514 returns the exit value, the text given to notebookutils.notebook.exit. On Spark, the pool's node size limits the driver and the executor each: Small 4 cores and 28g, Medium (starter pool) 8 and 56g, Large 16 and 112g. Why a Spark run failed is in its driver log: fabric/929.
---

# Fabric 515 — BackgroundJobs_RunOnDemandNotebook

## Operation

POST `/v1/workspaces/{workspaceId}/notebooks/{notebookId}/jobs/execute/instances?beta=false` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation starts an immediate, ad-hoc run of one specific notebook item, identified by `workspaceId` and `notebookId`. It is item-scoped: each call targets exactly one notebook, not a workspace or tenant collection of notebooks. Unlike a scheduled or trigger-based run, the job begins as soon as the request is accepted — there is no wait for a cron-style schedule or an upstream event.

The request body is optional. When supplied, it lets the caller choose the compute engine for this specific run — `Spark`, `Jupyter`, or `DataWarehouse` — which must match the language the notebook is written in, and optionally tune that engine's configuration (session name, core and memory sizing, mount points, a default lakehouse, an attached environment, instance pool selection, and, for Spark, additional settings such as jars, Python files, and Spark properties). The body can also carry a list of named `parameters` (name, type, value) that are substituted into the notebook's parameter cell for this run only, without altering the notebook's own definition.

Because this API's beta version is being phased out (deprecation targeted for April 1, 2028), the caller must currently pass the query parameter `beta=false` explicitly to reach the release behavior described here.

## What it returns or changes

On success the call returns `202 Accepted` — the job execution is now in progress, it does not complete synchronously. The response carries a `Location` header pointing to the URL of the newly created job instance resource, and a `Retry-After` header telling the caller how many seconds to wait before the first status poll of that job instance. The call itself does not return notebook output; a caller polls the job instance resource named in `Location` to track status and eventually the result.

## Who can call it and at what scope

The effect is scoped to the single notebook item named in the path — it creates one job instance against that item, not a tenant- or workspace-wide action. The caller needs the delegated scope `Notebook.Execute.All` or `Item.Execute.All`. Both interactive users and service principals or managed identities are supported for this call.

## Limitations

The `beta` query parameter is required and must be set to `false` to use the current release behavior; the underlying API is a graduated beta scheduled for full deprecation of the beta path on April 1, 2028. The service enforces a per-caller rate limit, returning `429` with a `Retry-After` header when exceeded. Documented failure conditions include `MissingMinimalPermissions`, `InvalidJobType`, `TooManyRequestsForJobs` (too many on-demand run requests), `ItemNotFound`, and `ComputeTypeMismatch` (requested compute does not match the notebook's configured compute).
