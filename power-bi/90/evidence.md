---
plane: PowerBI
spotultra_id: "90"
operation_id: Datasets_GetDatasets
capability: semantic-models/semantic-model/list
method: GET
path: /v1.0/myorg/datasets
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 90 — Datasets_GetDatasets

## Spec source

`tools/sources/authoring/semantic-models/actions/semantic-model.json` — the operation located by `"x-spotultra-spotultra-id": "90"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/semantic-model.json` (spec record)

Returns a list of datasets from **My workspace**. (`paths["/v1.0/myorg/datasets"]["get"].summary`)
Required Scope: Dataset.ReadWrite.All or Dataset.Read.All. (`paths["/v1.0/myorg/datasets"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/get-datasets

Interface: `GET https://api.powerbi.com/v1.0/myorg/datasets` — no path parameters; the call is implicitly scoped to the caller's own My Workspace.
Response `Datasets` object wraps a `value` array of `Dataset` objects.
`Dataset` fields include: `id`, `name`, `description`, `webUrl`, `addRowsAPIEnabled`, `configuredBy`, `isRefreshable`, `isEffectiveIdentityRequired`, `isEffectiveIdentityRolesRequired`, `isOnPremGatewayRequired`, `isInPlaceSharingEnabled`, `targetStorageMode`, `queryScaleOutSettings`, `upstreamDataflows`, `createdDate`, `createReportEmbedURL`, `qnaEmbedURL`, `ContentProviderType`, `Encryption`, `users` (documented as an emptied/legacy field).
The documentation does not mention service principal profile support or a read/write content-limitation note for this My-Workspace variant (both of those are documented on the group-scoped sibling instead).
No pagination, rate-limit, or preview/beta notes are stated on this page.
