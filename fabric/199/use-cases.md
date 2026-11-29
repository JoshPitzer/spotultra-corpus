---
plane: Fabric
spotultra_id: "199"
operation_id: Items_ListDataPipelines
capability: data-factory/data-pipeline/list
method: GET
path: /v1/workspaces/{workspaceId}/dataPipelines
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 199 — Items_ListDataPipelines

## 1. Taking inventory of a workspace's data pipelines

A workspace administrator wants a full picture of what data pipelines live in a given workspace before a cleanup or audit. Listing the workspace's data pipelines returns each one's ID, display name, description, and folder, giving the administrator the inventory needed to plan next steps.

## 2. Finding a pipeline's ID before acting on it

Someone knows a data pipeline by name but needs its ID to retrieve, update, or delete it through the API. Listing the workspace's data pipelines and matching on `displayName` is the way to resolve the name to the `id` required by those other operations.

## 3. Checking for a naming collision before creating a pipeline

Before creating a new data pipeline, a person wants to confirm no pipeline with that display name already exists in the workspace. Listing the workspace's current data pipelines surfaces existing names so the collision can be avoided.
