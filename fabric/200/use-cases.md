---
plane: Fabric
spotultra_id: "200"
operation_id: Items_CreateDataPipeline
capability: data-factory/data-pipeline/create
method: POST
path: /v1/workspaces/{workspaceId}/dataPipelines
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 200 — Items_CreateDataPipeline

## 1. Standing up a new pipeline for a project

A team starting a new data integration project needs a data pipeline to orchestrate their workflow. Creating a data pipeline in their workspace gives them a new, named pipeline item ready to be built out.

## 2. Deploying a pipeline with its content already in place

An engineer wants to deploy a pipeline whose activities were already authored elsewhere, rather than creating an empty pipeline and rebuilding it by hand. Creating the data pipeline with its definition supplied up front produces a pipeline that's immediately functional.

## 3. Organizing new pipelines into a specific folder

A workspace uses folders to keep pipelines organized by team or purpose, and a new pipeline needs to land in the right folder from the start. Creating the data pipeline with a target folder ID places it there directly instead of requiring it to be moved afterward.
