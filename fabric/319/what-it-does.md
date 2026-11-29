---
plane: Fabric
spotultra_id: "319"
operation_id: Items_ListGraphModels
capability: graph/graph-model/list
method: GET
path: /v1/workspaces/{workspaceId}/graphModels
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 319 — Items_ListGraphModels

## Operation

GET `/v1/workspaces/{workspaceId}/graphModels` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the list of GraphModel items that exist in a specified Fabric workspace. GraphModel is a preview item type in Microsoft Fabric that represents a graph model — a structured representation of nodes, edges, and their properties, built for graph-shaped data and querying.

The response returns each GraphModel's core item properties: its ID, display name, description, item type, workspace ID, and sensitivity label, when set. It does not return the graph model's internal definition (its node types, edge types, or query behavior) — that is a separate operation.

By default, the operation lists GraphModels found anywhere in the workspace, including nested folders. Callers can narrow the listing to a specific folder, or restrict it to that folder only, without descending into nested folders beneath it.

## What it returns or changes

The response is a list of GraphModel objects under a `value` array. Each entry carries `id`, `displayName`, `description`, `type`, `workspaceId`, and `sensitivityLabel`. The `recursive` parameter controls whether nested folders are included (default true); `rootFolderId` scopes the listing to items under a specific folder instead of the workspace root; `continuationToken` retrieves the next page of results when the result set spans multiple pages.

## Who can call it and at what scope

Results are scoped to the caller: the operation returns only the GraphModels visible within the specified workspace, and the caller must hold at least a *viewer* role on that workspace to call it. It requires the `Workspace.Read.All` or `Workspace.ReadWrite.All` delegated scope. It supports calls made as a signed-in user, and as a service principal or managed identity.

## Limitations

GraphModel is currently a Preview item type. The operation supports pagination via `continuationToken`, so a single call may not return the complete list in one response. The service enforces a rate limit; when exceeded, the response is a 429 with a `Retry-After` header indicating the wait time.
