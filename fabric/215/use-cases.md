---
plane: Fabric
spotultra_id: "215"
operation_id: Items_CreateDataflow
capability: dataflows/dataflows/create
method: POST
path: /v1/workspaces/{workspaceId}/dataflows
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 215 — Items_CreateDataflow

## 1. Provisioning a new dataflow for an upcoming data prep project

A team is starting a new data ingestion effort and needs a place to build their transformation logic, so a new Dataflow item is created in the target workspace with a name and description.

## 2. Deploying a dataflow definition built and tested elsewhere

A developer has authored and tested a dataflow's query logic outside the target workspace and wants to deploy it as a fully working item in one step, so the Dataflow is created with its public definition included in the request.

## 3. Creating a dataflow inside an organized folder structure

A workspace uses folders to separate data assets by team, so a new dataflow is created with a specific `folderId` so it lands in the right folder rather than the workspace root.
