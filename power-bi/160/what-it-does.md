---
plane: PowerBI
spotultra_id: "160"
operation_id: Datasets_GetDatasetsInGroup
capability: semantic-models/semantic-model/list
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 160 — Datasets_GetDatasetsInGroup

## Operation

GET `/v1.0/myorg/groups/{groupId}/datasets` — PowerBI plane, `api.powerbi.com`.

## What it does

Returns every dataset (semantic model) that sits in a specific, named Power BI workspace — referred to in this classic API as a "group" and identified by the `groupId` path parameter. This is Power BI's classic REST API, not the Fabric workspace-item API; the resource shape, host, and permission model belong to that classic surface. Microsoft documents these fields as deprecated: `value[].users` in the response (documented as empty and to be removed; use power-bi/27 (`Datasets_GetDatasetUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead).

Unlike the My-Workspace variant of this call, the response content a caller sees depends on their permission level on each dataset: a caller with Write permission on a dataset receives the full field set, while a caller with only Read permission receives a limited subset (in the documented example, only `id` and `name`).

## What it returns or changes

Returns a `Datasets` object with a `value` array of `Dataset` items. When the caller has Write permission, fields can include `id`, `name`, `configuredBy`, `isRefreshable`, `isEffectiveIdentityRequired`, `isEffectiveIdentityRolesRequired`, `isOnPremGatewayRequired`, `addRowsAPIEnabled`, `targetStorageMode`, `queryScaleOutSettings`, and `upstreamDataflows`. No tenant state changes — this is a read-only listing.

## Who can call it and at what scope

Results are scoped to the single named workspace given by `groupId`, not My Workspace and not tenant-wide. The required scope is `Dataset.ReadWrite.All` or `Dataset.Read.All`. This call can also be made by a service principal profile, which is relevant for Power BI Embedded multi-tenancy solutions.

## Limitations

The caller must have Write permission on a given dataset to receive its full content; with only Read permission, the response for that dataset is limited.
