---
plane: PowerBI
spotultra_id: "90"
operation_id: Datasets_GetDatasets
capability: semantic-models/semantic-model/list
method: GET
path: /v1.0/myorg/datasets
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 90 — Datasets_GetDatasets

## Operation

GET `/v1.0/myorg/datasets` — PowerBI plane, `api.powerbi.com`.

## What it does

Returns every dataset (semantic model, in Power BI's classic terminology) that sits in the caller's own **My Workspace** — the personal workspace every Power BI user has, as opposed to a shared, named workspace. This is Power BI's classic REST API, not the Fabric workspace-item API: the host, authentication model, and resource shape are all different from the Fabric surface even though both ultimately describe the same underlying semantic model concept. Microsoft documents these fields as deprecated: `value[].users` in the response (documented as empty and to be removed; use power-bi/27 (`Datasets_GetDatasetUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead).

There is no workspace or group identifier in the path — the scope is implicit and always resolves to the caller's own My Workspace. There is no pagination parameter documented for this call.

## What it returns or changes

Returns a `Datasets` object with a `value` array of `Dataset` items. Each `Dataset` can include `id`, `name`, `description`, `webUrl`, `configuredBy` (the owner), `isRefreshable`, `isEffectiveIdentityRequired`, `isEffectiveIdentityRolesRequired`, `isOnPremGatewayRequired`, `addRowsAPIEnabled`, `targetStorageMode`, `queryScaleOutSettings`, and `upstreamDataflows`. No tenant state changes — this is a read-only listing.

## Who can call it and at what scope

Results are scoped to the calling user's own My Workspace — there is no way to target a different user's My Workspace or a named group with this call. The required scope is `Dataset.ReadWrite.All` or `Dataset.Read.All`.

## Limitations

None stated.
