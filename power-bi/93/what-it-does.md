---
plane: PowerBI
spotultra_id: "93"
operation_id: Datasets_GetDataset
capability: semantic-models/semantic-model/get
method: GET
path: /v1.0/myorg/datasets/{datasetId}
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 93 — Datasets_GetDataset

## Operation

GET `/v1.0/myorg/datasets/{datasetId}` — PowerBI plane, `api.powerbi.com`.

## What it does

Returns the properties of one specific dataset that lives in the caller's own My Workspace, identified by `datasetId`, using Power BI's classic REST API. This is a single-item lookup by ID, not a listing — it returns exactly one dataset's details, distinct from the Fabric REST API's equivalent single-item lookup on the modern workspace-item surface. Microsoft documents these fields as deprecated: `users` in the response (documented as empty and to be removed; use power-bi/27 (`Datasets_GetDatasetUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead).

## What it returns or changes

Returns a single `Dataset` object. Documented fields include `id`, `name`, `configuredBy` (owner), `isRefreshable`, `isEffectiveIdentityRequired`, `isEffectiveIdentityRolesRequired`, `isOnPremGatewayRequired`, and `addRowsAPIEnabled`. No tenant state changes — this is a read-only lookup.

## Who can call it and at what scope

Scoped to a single dataset in the caller's own My Workspace — there is no way to target a different user's My Workspace or a named workspace with this call. The required scope is `Dataset.ReadWrite.All` or `Dataset.Read.All`.

## Limitations

None stated.
