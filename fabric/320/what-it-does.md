---
plane: Fabric
spotultra_id: "320"
operation_id: Items_CreateGraphModel
capability: graph/graph-model/create
method: POST
path: /v1/workspaces/{workspaceId}/graphModels
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 320 — Items_CreateGraphModel

## Operation

POST `/v1/workspaces/{workspaceId}/graphModels` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new GraphModel item in a specified Fabric workspace. A GraphModel is a preview Fabric item type representing graph-shaped data — nodes, edges, and their properties. Creation can happen two ways: with only a display name and description, producing an empty graph model shell to be defined later, or with a full public definition supplied inline, which populates the graph's structure and data sources at creation time.

Because provisioning a GraphModel can take time, this operation is a long-running operation: a request may complete immediately with the created item, or it may return an in-progress status that the caller tracks to completion using the returned operation reference.

## What it returns or changes

On immediate success, the response is the newly created GraphModel object, including its assigned `id`, `displayName`, `description`, `type`, `workspaceId`, and `sensitivityLabel`. On acceptance without immediate completion, the response carries a `Location` header and an `x-ms-operation-id` for tracking provisioning progress, plus a `Retry-After` header. Optional request fields let the caller place the new item in a specific folder (`folderId`), supply its full structural definition (`definition`), and apply a sensitivity label (`sensitivityLabelSettings`).

## Who can call it and at what scope

The effect is scoped to the target workspace: the new GraphModel is created inside the workspace named in the request. The caller must hold at least a *contributor* role on that workspace and needs the `Item.ReadWrite.All` delegated scope. It supports calls made as a signed-in user, and as a service principal or managed identity.

## Limitations

GraphModel is currently a Preview item type. The workspace must be on a supported Fabric capacity to create a GraphModel. The service enforces a rate limit; when exceeded, the response is a 429 with a `Retry-After` header. A workspace has a limit on the number of items it can hold.
