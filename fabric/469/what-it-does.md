---
plane: Fabric
spotultra_id: "469"
operation_id: Items_ListMLExperiments
capability: ml/ml-experiment/list
method: GET
path: /v1/workspaces/{workspaceId}/mlExperiments
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 469 — Items_ListMLExperiments

## Operation

GET `/v1/workspaces/{workspaceId}/mlExperiments` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the list of ML Experiment items that exist in a given Fabric workspace. An ML Experiment is a Fabric item type (`MLExperiment` in the item type enumeration) used to organize and track machine learning training runs; each experiment carries an internal `mlFlowExperimentId` tying it to the underlying MLflow tracking store. This operation lists the experiment items themselves — their identity and metadata — not the individual training runs, metrics, or parameters recorded inside a given experiment.

By default the listing is recursive: it returns experiments in the workspace's root folder and in every nested folder beneath it. The `recursive` query parameter can be set to `false` to list only the items directly in a folder, and `rootFolderId` can scope the listing to start from a specific folder instead of the workspace root. Because a workspace can hold many experiments, the operation supports pagination through `continuationToken`.

## What it returns or changes

The response is an `MLExperiments` object containing a `value` array of `MLExperiment` entries. Each entry includes the item's `id`, `displayName`, `description`, `type` (`MLExperiment`), `workspaceId`, `folderId`, any applied `tags`, `sensitivityLabel`, and a `properties.mlFlowExperimentId`. When more results remain, the response also carries a `continuationToken` and `continuationUri` for retrieving the next page. This is a read-only operation: it changes no tenant state.

## Who can call it and at what scope

Results are scoped to the single workspace identified by `workspaceId`, not tenant-wide. The caller must hold at least the *viewer* workspace role on that workspace. The required delegated scopes are `Workspace.Read.All` or `Workspace.ReadWrite.All`. Only the user identity is supported for this call; service principals and managed identities are not.

## Limitations

The service returns HTTP 429 with a `Retry-After` header when the rate limit is exceeded. Pagination is required to retrieve full result sets beyond the first page via `continuationToken`. An `InvalidItemType` error can occur if the item type filter is invalid. None stated beyond these.
