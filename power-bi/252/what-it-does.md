---
plane: PowerBI
spotultra_id: "252"
operation_id: Pipelines_GetPipelines
capability: deployment-lifecycle/deployment-pipelines/list
method: GET
path: /v1.0/myorg/pipelines
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 252 — Pipelines_GetPipelines

## Operation

GET `/v1.0/myorg/pipelines` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the deployment pipelines that the calling identity has access to, using the Power BI REST API surface. A deployment pipeline moves content — such as reports and semantic models — through a sequence of stages toward release. This call returns the full accessible set in one response; it takes no parameters to narrow or page the result.

## What it returns or changes

It changes nothing — this is a read-only call. Each entry in the returned collection carries the pipeline's `id`, `displayName`, and `description`.

## Who can call it and at what scope

Results are scoped to the caller: the operation returns only the deployment pipelines the calling identity has access to, not every pipeline in the tenant. It requires the scope Pipeline.Read.All or Pipeline.ReadWrite.All.

## Limitations

None stated.
