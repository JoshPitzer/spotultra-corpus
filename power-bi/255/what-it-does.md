---
plane: PowerBI
spotultra_id: "255"
operation_id: Pipelines_GetPipeline
capability: deployment-lifecycle/deployment-pipelines/get
method: GET
path: /v1.0/myorg/pipelines/{pipelineId}
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 255 — Pipelines_GetPipeline

## Operation

GET `/v1.0/myorg/pipelines/{pipelineId}` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the details for one specific deployment pipeline, identified by its ID, using the Power BI REST API surface. It is the detail view for a deployment pipeline whose ID is already known, and by default it includes the pipeline's stages.

## What it returns or changes

It changes nothing — this is a read-only call. It requires `pipelineId` in the path. The optional `$expand` query parameter (default `stages`) controls whether stage detail is included; when stages are expanded, each stage carries `order` and, where a workspace is assigned, `workspaceId` and `workspaceName`. The response returns `id`, `displayName`, `description`, and `stages`.

## Who can call it and at what scope

Access to the pipeline's details is scoped to that one pipeline named by ID in the request. It requires the scope Pipeline.ReadWrite.All or Pipeline.Read.All.

## Limitations

None stated.
