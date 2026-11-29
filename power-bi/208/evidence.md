---
plane: PowerBI
spotultra_id: "208"
operation_id: Reports_GenerateTokenInGroup
capability: reports/report-tokens/generate-token
method: POST
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/GenerateToken
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 208 — Reports_GenerateTokenInGroup

## Spec source

`tools/sources/authoring/reports/actions/report-tokens.json` — the operation located by `"x-spotultra-spotultra-id": "208"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/reports/actions/report-tokens.json` (spec record)

"Generates an embed token to view or edit the specified report from the specified workspace." (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/GenerateToken"]["post"].summary`)
Tip: "To create embed tokens, it's recommended to use the latest API, Generate Token. Generate token supports additional functions, such as creating a token for multiple items." (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/GenerateToken"]["post"].description`)
Important: "This API call is only relevant to the embed for your customers scenario." (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/GenerateToken"]["post"].description`)
Permissions: "When using a service principal for authentication, refer to Embed Power BI content with service principal... This API call can be called by a service principal profile." (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/GenerateToken"]["post"].description`)
Required Scope: "All of the following, unless a requirement doesn't apply: Report.ReadWrite.All or Report.Read.All; Dataset.ReadWrite.All or Dataset.Read.All; Content.Create, required if the allowSaveAs flag is specified." (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/GenerateToken"]["post"].description`)
Limitations: "For Azure Analysis Services or Analysis Services on-premises live connection reports, generating an embed token with row-level security may not work for several minutes after a Rebind Report." (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/GenerateToken"]["post"].description`)
`groupId` (path, required, string uuid): "The workspace ID." (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/GenerateToken"]["post"].parameters[0].description`)
`reportId` (path, required, string uuid): "The report ID." (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/GenerateToken"]["post"].parameters[1].description`)
Request body (`GenerateTokenRequest`): `accessLevel` (`TokenAccessLevel`: View or Edit for this scenario), `allowSaveAs` ("Whether an embedded report can be saved as a new report. The default value is false." (`definitions["GenerateTokenRequest"].properties.allowSaveAs.description`)), `identities`, `lifetimeInMinutes`.

### https://learn.microsoft.com/en-us/rest/api/power-bi/embed-token/reports-generate-token-in-group

Interface: `POST https://api.powerbi.com/v1.0/myorg/groups/{groupId}/reports/{reportId}/GenerateToken`.
Responses: 200 OK returns an `EmbedToken` with `token`, `tokenId`, `expiration`.
Sample request: `POST .../groups/{groupId}/reports/{reportId}/GenerateToken` with a body that sets the optional string `accessLevel` (one of `Create`, `Edit`, `View`) and the optional `identities` array, whose objects carry a `username` string and a `reports` array of strings. It returns a 200 response with the always-present string members `token`, `tokenId` (uuid) and `expiration` (date-time).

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
