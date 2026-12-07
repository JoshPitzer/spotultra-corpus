---
plane: PowerBI
spotultra_id: "164"
operation_id: Datasets_GetDatasetInGroup
capability: semantic-models/semantic-model/get
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 164 — Datasets_GetDatasetInGroup

## Operation

GET `/v1.0/myorg/groups/{groupId}/datasets/{datasetId}` — PowerBI plane, `api.powerbi.com`.

## What it does

Returns the properties of one specific dataset in a named workspace (a "group"), identified by both `groupId` and `datasetId`, using Power BI's classic REST API. As with the group-scoped listing, the amount of detail returned depends on the caller's permission level on the dataset: full content requires Write permission, while Read-only permission returns a limited subset (in the documented example, just `id` and `name`). Microsoft documents these fields as deprecated: `users` in the response (documented as empty and to be removed; use power-bi/27 (`Datasets_GetDatasetUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead).

## What it returns or changes

Returns a single `Dataset` object. With Write permission, documented fields include `id`, `name`, `configuredBy`, `isRefreshable`, `isEffectiveIdentityRequired`, `isEffectiveIdentityRolesRequired`, `isOnPremGatewayRequired`, `addRowsAPIEnabled`, and `targetStorageMode`. No tenant state changes — this is a read-only lookup.

## Who can call it and at what scope

Scoped to a single dataset in the specific named workspace given by `groupId`, not My Workspace. The required scope is `Dataset.ReadWrite.All` or `Dataset.Read.All`. This call can also be made by a service principal profile, relevant for Power BI Embedded multi-tenancy solutions.

## Limitations

The caller must have Write permission on the dataset to receive its full content; with only Read permission, the response is limited to a subset of fields.
