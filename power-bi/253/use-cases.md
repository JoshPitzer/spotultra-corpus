---
plane: PowerBI
spotultra_id: "253"
operation_id: Pipelines_CreatePipeline
capability: deployment-lifecycle/deployment-pipelines/create
method: POST
path: /v1.0/myorg/pipelines
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 253 — Pipelines_CreatePipeline

## 1. Standing up a release process for a new project

A team starting a new project wants a place to manage content promotion in Power BI. They create a deployment pipeline with a display name and description describing its purpose.

## 2. Formalizing an ad hoc promotion habit

A team has been manually copying content between workspaces without a structured pipeline. They create a deployment pipeline through the Power BI REST API to give their promotion process a named home.

## 3. Provisioning a pipeline via automation

An engineering team wants their provisioning scripts to create a deployment pipeline automatically for each new project against the Power BI REST API. The automation issues this call with a display name to bring the pipeline into existence without manual setup.
