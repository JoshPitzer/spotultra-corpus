---
plane: PowerBI
spotultra_id: "148"
operation_id: Tiles_GenerateTokenInGroup
capability: dashboards/dashboard-tokens/generate-tile-token
method: POST
path: /v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles/{tileId}/GenerateToken
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 148 — Tiles_GenerateTokenInGroup

## Spec source

`tools/sources/authoring/dashboards/actions/dashboard-tokens.json` — the operation located by `"x-spotultra-spotultra-id": "148"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/dashboards/actions/dashboard-tokens.json` (spec record)

Generates an embed token to view the specified tile from the specified workspace. (`paths["/v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles/{tileId}/GenerateToken"]["post"].summary`)
This API call is only relevant to the embed for your customers scenario. (`paths["/v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles/{tileId}/GenerateToken"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/embed-token/tiles-generate-token-in-group

Permissions: when using a service principal for authentication, see the service principal embedding documentation; this API call can be called by a service principal profile.
Required Scope: all of Dashboard.ReadWrite.All or Dashboard.Read.All; Report.ReadWrite.All or Report.Read.All; Dataset.ReadWrite.All or Dataset.Read.All.
Request: `POST https://api.powerbi.com/v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles/{tileId}/GenerateToken`.
URI parameters: `groupId` (path, required, string uuid) — the workspace ID; `dashboardId` (path, required, string uuid) — the dashboard ID; `tileId` (path, required, string uuid) — the tile ID.
Request body (`GenerateTokenRequest`): `accessLevel` (TokenAccessLevel: View, Edit, Create), `allowSaveAs` (boolean, default false, only applies to report embedding), `datasetId` (string, only applies to report-creation tokens), `identities` (array of EffectiveIdentity, for row-level security), `lifetimeInMinutes` (integer, can shorten but not extend token lifetime; 0 is treated as null).
Response 200: `EmbedToken` object with `token` (string), `tokenId` (string uuid), and `expiration` (date-time UTC).

## SQL token fill

The contract declares that `identities[].identityBlob.value` takes the signed-in user's
Azure SQL access token, filled in by the consumer when the request is sent; the client never
supplies a value there. The embed token the operation returns is credential material the contract
withholds, so a filled identity is never handed on.

Microsoft documents the identity blob for Azure SQL Database data sources, in an app-owns-data
setup where the caller is a service principal, which has not been tried. On a Fabric warehouse, a lakehouse SQL analytics endpoint, a mirrored database's SQL endpoint, a SQL database in Fabric and an Eventhouse the service
refuses an effective identity with a blob: with single sign-on off on a SQL database or Eventhouse
it says the blob requires single sign-on on the data source, and otherwise that the dataset
should not have an effective identity. No tile could be created to try this operation.
