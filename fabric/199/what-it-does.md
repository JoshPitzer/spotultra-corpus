---
plane: Fabric
spotultra_id: "199"
operation_id: Items_ListDataPipelines
capability: data-factory/data-pipeline/list
method: GET
path: /v1/workspaces/{workspaceId}/dataPipelines
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 199 — Items_ListDataPipelines

## Operation

GET `/v1/workspaces/{workspaceId}/dataPipelines` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the data pipelines that exist in a specified workspace. It is a read-only listing call: given a workspace ID, it enumerates the data pipeline items in that workspace and returns their properties, without changing anything.

By default the listing includes items in the workspace's nested folders as well as the workspace root, and this can be narrowed with the `recursive` and `rootFolderId` parameters described below. Because a workspace can contain many pipelines, the results are paginated.

## What it returns or changes

The response is a `DataPipelines` object containing a `value` array of `DataPipeline` entries. Each entry includes the pipeline's `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `sensitivityLabel`, `tags`, and `defaultIdentity`.

Notable optional parameters: `recursive` controls whether items in nested folders are included (true, the default) or only items directly in the target folder (false); `rootFolderId` filters the listing to a specific folder instead of the workspace root; `continuationToken` retrieves the next page of results, matching the `continuationToken` and `continuationUri` fields the response supplies when more results remain.

## Who can call it and at what scope

Results are scoped to the single workspace named in the request — this operation lists data pipelines within that one workspace, not across the tenant. The caller must hold at least the *viewer* workspace role on that workspace, and the request must carry the delegated scope Workspace.Read.All or Workspace.ReadWrite.All. Both user identities and service principal / managed identities are supported.

## Limitations

The service enforces a rate limit; when exceeded, it returns a 429 response with a `Retry-After` header stating how long to wait before retrying. Results are paginated via `continuationToken`/`continuationUri`. None stated beyond these.
