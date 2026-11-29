---
plane: PowerBI
spotultra_id: "173"
operation_id: Datasets_GenerateTokenInGroup
capability: semantic-models/dataset-tokens/generate-token
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/GenerateToken
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 173 — Datasets_GenerateTokenInGroup

## Spec source

`tools/sources/authoring/semantic-models/actions/dataset-tokens.json` — the operation located by `"x-spotultra-spotultra-id": "173"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/dataset-tokens.json` (spec record)

Generates an embed token based on the specified dataset from the specified workspace. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/GenerateToken"]["post"].summary`)
Note: an embed token can be used to embed Q&A within your application. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/GenerateToken"]["post"].description`)
Important: this API call is only relevant to the "embed for your customers" (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/GenerateToken"]["post"].description`) scenario.
Required Scope: Dataset.ReadWrite.All or Dataset.Read.All. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/GenerateToken"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/embed-token/datasets-generate-token-in-group

Tip: to create embed tokens, it's recommended to use the latest API, Generate Token, which supports additional functions such as creating a token for multiple items.
Permissions: when using a service principal for authentication, see Embed Power BI content with service principal; this call can be called by a service principal profile.
Interface: `POST https://api.powerbi.com/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/GenerateToken`.
URI parameters: `datasetId` (path, required, string) — the dataset ID; `groupId` (path, required, string uuid) — the workspace ID.
Request body (`GenerateTokenRequest`): `accessLevel` (`TokenAccessLevel`: View, Edit, or Create), `allowSaveAs` (boolean, default false, for report embedding only), `datasetId` (string, used for report creation only), `identities` (array of `EffectiveIdentity` for row-level security), `lifetimeInMinutes`.
Response `200 OK` returns `EmbedToken`: `token`, `tokenId`, `expiration`.
This operation's request body and path address exactly one dataset (`datasetId`) inside exactly one workspace (`groupId`) — confirming it does not accept a list of multiple datasets, reports, or target workspaces the way the tenant-wide Generate Token operation does.

## SQL token fill

The contract declares that `identities[].identityBlob.value` takes the signed-in user's
Azure SQL access token, filled in by the consumer when the request is sent; the client never
supplies a value there. The embed token the operation returns is credential material the contract
withholds, so a filled identity is never handed on.

Microsoft documents the identity blob for Azure SQL Database data sources, in an app-owns-data
setup where the caller is a service principal, which has not been tried. On a Fabric warehouse, a lakehouse SQL analytics endpoint, a mirrored database's SQL endpoint, a SQL database in Fabric and an Eventhouse the service
refuses an effective identity with a blob: with single sign-on off on a SQL database or Eventhouse
it says the blob requires single sign-on on the data source, and otherwise that the dataset
should not have an effective identity.
