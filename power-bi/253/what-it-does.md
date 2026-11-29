---
plane: PowerBI
spotultra_id: "253"
operation_id: Pipelines_CreatePipeline
capability: deployment-lifecycle/deployment-pipelines/create
method: POST
path: /v1.0/myorg/pipelines
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 253 — Pipelines_CreatePipeline

## Operation

POST `/v1.0/myorg/pipelines` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation creates a new deployment pipeline using the Power BI REST API surface. A deployment pipeline is the mechanism for moving content — such as reports and semantic models — through a sequence of stages toward release. The caller supplies a display name and, optionally, a description; the created pipeline's stages are configured separately rather than in this request body.

## What it returns or changes

It changes tenant state by creating a new deployment pipeline resource. The request body requires `displayName` (up to 256 characters) and accepts an optional `description` (up to 1024 characters). On success it returns the newly created pipeline's `id`, `displayName`, and `description`.

## Who can call it and at what scope

The created pipeline belongs to the tenant, but this call itself acts only on behalf of the caller creating it — it does not affect any pipeline other than the one being created. It requires the scope Pipeline.ReadWrite.All.

## Limitations

None stated.
