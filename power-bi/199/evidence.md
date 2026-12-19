---
plane: PowerBI
spotultra_id: "199"
operation_id: Reports_GenerateTokenForCreateInGroup
capability: reports/report-tokens/generate-token-for-create
method: POST
path: /v1.0/myorg/groups/{groupId}/reports/GenerateToken
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 199 — Reports_GenerateTokenForCreateInGroup

## Spec source

`tools/sources/authoring/reports/actions/report-tokens.json` — the operation located by `"x-spotultra-spotultra-id": "199"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/reports/actions/report-tokens.json` (spec record)

"Generates an embed token to allow report creation in the specified workspace based on the specified dataset." (`paths["/v1.0/myorg/groups/{groupId}/reports/GenerateToken"]["post"].summary`)
Tip: "To create embed tokens, it's recommended to use the latest API, Generate Token. Generate token supports additional functions, such as creating a token for multiple items." (`paths["/v1.0/myorg/groups/{groupId}/reports/GenerateToken"]["post"].description`)
Important: "This API call is only relevant to the embed for your customers scenario." (`paths["/v1.0/myorg/groups/{groupId}/reports/GenerateToken"]["post"].description`)
Permissions: "When using a service principal for authentication, refer to Embed Power BI content with service principal... This API call can be called by a service principal profile." (`paths["/v1.0/myorg/groups/{groupId}/reports/GenerateToken"]["post"].description`)
Required Scope: "All of the following: Content.Create; Report.ReadWrite.All or Report.Read.All; Dataset.ReadWrite.All or Dataset.Read.All." (`paths["/v1.0/myorg/groups/{groupId}/reports/GenerateToken"]["post"].description`)
Limitations: "For Azure Analysis Services or Analysis Services on-premises live connection reports, generating an embed token with row-level security may not work for several minutes after a Rebind Report api call." (`paths["/v1.0/myorg/groups/{groupId}/reports/GenerateToken"]["post"].description`)
`groupId` (path, required, string uuid): "The workspace ID." (`paths["/v1.0/myorg/groups/{groupId}/reports/GenerateToken"]["post"].parameters[0].description`)
Request body (`GenerateTokenRequest`): `accessLevel` (`TokenAccessLevel`: View, Edit, or Create — "Create" "Indicates that the generated embed token grants create permission. Only applies when you generate an embed token for report creation." (`definitions["GenerateTokenRequest"].properties.accessLevel["x-ms-enum"].values[2].description`)), `datasetId` ("The dataset ID used for report creation. Only applies when you generate an embed token for report creation." (`definitions["GenerateTokenRequest"].properties.datasetId.description`)), `allowSaveAs`, `identities`, `lifetimeInMinutes`.

### https://learn.microsoft.com/en-us/rest/api/power-bi/embed-token/reports-generate-token-for-create-in-group

Interface: `POST https://api.powerbi.com/v1.0/myorg/groups/{groupId}/reports/GenerateToken` — the path carries no `reportId`, since no report exists yet.
Responses: 200 OK returns an `EmbedToken` with `token`, `tokenId`, `expiration`.
Sample request: `POST .../groups/{groupId}/reports/GenerateToken` with a body that sets only the optional string members `accessLevel` (one of `Create`, `Edit`, `View`) and `datasetId` returns a 200 response with the always-present string members `token`, `tokenId` (uuid) and `expiration` (date-time).

## Service behaviour

The upstream spec shares `GenerateTokenRequest` with the report embed token and marks every
member optional. On 2026-12-17 (UTC), in a development tenant, this operation was sent with only
`groupId` and no `accessLevel` or `datasetId`. It answered 400 with error code `InvalidRequest`
and the message `Resource access type View unsupported for Reports`: left out, `accessLevel`
defaults to `View`, which this operation refuses. The definition's own descriptions limit `Create`
and `datasetId` to report creation, which is this operation's only purpose. The spec copy therefore
gives this operation its own `GenerateTokenForCreateRequest`, with `accessLevel` fixed to `Create`
and `datasetId` required; the report embed token (`Reports_GenerateTokenInGroup`) keeps
`GenerateTokenRequest` unchanged.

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
