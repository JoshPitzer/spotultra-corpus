---
plane: PowerBI
spotultra_id: "256"
operation_id: Pipelines_UpdatePipeline
capability: deployment-lifecycle/deployment-pipelines/update
method: PATCH
path: /v1.0/myorg/pipelines/{pipelineId}
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 256 — Pipelines_UpdatePipeline

## 1. Renaming a pipeline after a project rename

A project was renamed and its Power BI deployment pipeline still carries the old name. The pipeline owner updates the pipeline's `displayName` by ID so it matches the current project name.

## 2. Adding a missing description

A deployment pipeline was created in Power BI without a description, leaving other team members unsure of its purpose. The owner updates the pipeline to add a clear description explaining what it's for.

## 3. Aligning naming with a new convention

A team adopts a standard naming convention for deployment pipelines and needs to bring an older Power BI pipeline in line with it. The owner updates the pipeline's display name to match the new convention.
