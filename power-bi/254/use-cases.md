---
plane: PowerBI
spotultra_id: "254"
operation_id: Pipelines_DeletePipeline
capability: deployment-lifecycle/deployment-pipelines/delete
method: DELETE
path: /v1.0/myorg/pipelines/{pipelineId}
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 254 — Pipelines_DeletePipeline

## 1. Retiring a pipeline after a project ends

A project that used a dedicated deployment pipeline in Power BI has concluded, and its content no longer needs to move between stages. The pipeline's owner deletes it by ID to remove the now-unused resource, once any active deployment operation has finished.

## 2. Cleaning up a duplicate pipeline

A team accidentally created two deployment pipelines in Power BI for the same purpose. The owner deletes the duplicate by ID so only the correct one remains.

## 3. Removing a pipeline created in error

Someone created a deployment pipeline in Power BI with the wrong setup and wants to start over rather than fix it. The owner deletes the mistaken pipeline by ID before creating a replacement.
