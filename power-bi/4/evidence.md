---
plane: PowerBI
spotultra_id: "4"
operation_id: EmbedToken_GenerateToken
capability: semantic-models/dataset-tokens/generate-token-multi
method: POST
path: /v1.0/myorg/GenerateToken
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 4 — EmbedToken_GenerateToken

## Spec source

`tools/sources/authoring/semantic-models/actions/dataset-tokens.json` — the operation located by `"x-spotultra-spotultra-id": "4"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/dataset-tokens.json` (spec record)

Generates an embed token for multiple reports, datasets, and target workspaces. (`paths["/v1.0/myorg/GenerateToken"]["post"].summary`)
Important: this API call is only relevant to the "embed for your customers" (`paths["/v1.0/myorg/GenerateToken"]["post"].description`) scenario.

### https://learn.microsoft.com/en-us/rest/api/power-bi/embed-token/generate-token

Reports and datasets don't have to be related. You can bind a report to a dataset during embedding. You can only create a report in workspaces specified by the `targetWorkspaces` parameter.
Permissions: when using a service principal for authentication, see Embed Power BI content with service principal; this call can be called by a service principal profile.
Required Scope: Content.Create (required if a target workspace is specified), Report.ReadWrite.All or Report.Read.All (required if a report is specified), Report.ReadWrite.All (required if `allowEdit` is specified for at least one report), and Dataset.ReadWrite.All or Dataset.Read.All.
Limitations: reports can only be created in workspaces listed in `targetWorkspaces`; all reports and datasets must reside in a V2 workspace; all target workspaces must be V2 workspaces; maximum 50 reports; maximum 50 datasets; maximum 50 target workspaces; for Azure Analysis Services or on-premises Analysis Services live connection reports, an embed token with row-level security might not work for several minutes after a rebind.
Interface: `POST https://api.powerbi.com/v1.0/myorg/GenerateToken`.
Request body (`GenerateTokenRequestV2`): `datasets` (array of `GenerateTokenRequestV2Dataset`, each with `id` and optional `xmlaPermissions`), `reports` (array of `GenerateTokenRequestV2Report`, each with `id` and optional `allowEdit`), `targetWorkspaces` (array of `GenerateTokenRequestV2TargetWorkspace`, each with `id`), `identities` (array of `EffectiveIdentity` for row-level security), `lifetimeInMinutes`, and `datasourceIdentities` (for SSO-enabled data sources).
Response `200 OK` returns `EmbedToken`: `token`, `tokenId`, `expiration`.
The request body demonstrably accepts a list of `datasets`, a list of `reports`, and a list of `targetWorkspaces` in a single call — confirming this operation covers multiple items (potentially of different kinds) and is not scoped to any single group/workspace path segment, unlike the group- and dataset-scoped GenerateTokenInGroup operation.

## SQL token fill

The contract declares that `identities[].identityBlob.value` and `datasourceIdentities[].identityBlob` takes the signed-in user's
Azure SQL access token, filled in by the consumer when the request is sent; the client never
supplies a value there. The embed token the operation returns is credential material the contract
withholds, so a filled identity is never handed on.

Microsoft documents the identity blob for Azure SQL Database data sources, in an app-owns-data
setup where the caller is a service principal, which has not been tried. On a Fabric warehouse, a lakehouse SQL analytics endpoint, a mirrored database's SQL endpoint, a SQL database in Fabric and an Eventhouse the service
refuses an effective identity with a blob: with single sign-on off on a SQL database or Eventhouse
it says the blob requires single sign-on on the data source, and otherwise that the dataset
should not have an effective identity. For a paginated report, `datasourceIdentities` is refused unless the caller is a service principal.
