---
plane: Fabric
spotultra_id: "220"
operation_id: Items_GetDataflowDefinition
capability: dataflows/dataflow-definition/get
method: POST
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 220 — Items_GetDataflowDefinition

## 1. Reviewing a Dataflow's query logic before reuse

A data engineer wants to reuse the transformation logic from an existing Dataflow in a new project. Retrieving the Dataflow's definition returns its mashup document and query metadata, letting the engineer inspect exactly what queries and transforms it contains before deciding what to copy.

## 2. Backing up a Dataflow's definition for source control

Before making risky changes to a production Dataflow, a team wants a snapshot of its current definition saved outside the service. Getting the Dataflow's definition returns all of its parts — query metadata, mashup document, and any mapping data flow files — as Base64-encoded content that can be stored in a repository.

## 3. Auditing what a Dataflow actually contains

An administrator investigating a data quality issue needs to see precisely what queries and connections a suspect Dataflow's definition includes, without altering anything. Retrieving the definition surfaces the full set of definition parts for inspection.
