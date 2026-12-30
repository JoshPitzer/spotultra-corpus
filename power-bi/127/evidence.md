---
plane: PowerBI
spotultra_id: "127"
operation_id: Gateways_UpdateDatasource
capability: gateways/gateway-datasources/update
method: PATCH
path: /v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 127 — Gateways_UpdateDatasource

## Spec source

`tools/sources/authoring/gateways/actions/gateway-datasources.json` — the operation located by `"x-spotultra-spotultra-id": "127"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/gateways/actions/gateway-datasources.json` (spec record)

Updates the credentials of the specified data source from the specified gateway. (`paths["/v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}"]["patch"].summary`)
This API call can be called by a service principal profile. (`paths["/v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}"]["patch"].description`)
Required Scope: Dataset.ReadWrite.All. (`paths["/v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/gateways/update-datasource

On-premises data source credentials must be encrypted using the gateway public key.
Permissions: with on-premises gateways, the user must have gateway admin permissions; with cloud data sources, the user must be the data source owner (ownership can be transferred with the Datasets - Take Over API or Paginated reports - Take Over API).
Limitations: when setting OAuth credentials, a refresh token isn't incorporated as it is through the Power BI service UI, so credentials can only be used for one hour; virtual network (VNet) gateways aren't supported; SAS Token credentials are supported only with AzureBlobStorage and AzureDataLakeStorage.
The request body requires a `credentialDetails` object (credentialType, credentials, encryptedConnection, encryptionAlgorithm, privacyLevel, and optional useCallerAADIdentity / useEndUserOAuth2Credentials flags).
A successful call returns 200 OK with no response body described.

## Credential binding

### Captured source

The shared `CredentialDetails` definition — reached by this operation and its sibling alone —
declares `credentials` as a required string, and `credential-material.json` marks it
always-credential. Both are preserved: the classification is not removed, weakened or restated.
The source also carries an opaque-binding declaration on that property, bounded at 4,096
decoded bytes, so the agent-facing input never holds a secret. It takes one of three values: an
empty string, which with `credentialType` `OAuth2` and `useCallerAADIdentity` `true` makes the
data source connect with the caller's own identity; a value that carries no password, key,
token, secret or `credentialData` value, such as `{"credentialData":[]}` for single sign-on; or
the name of an application-owned credential binding. The MCP does not carry a gateway credential.

### Boundary

No credential byte is placed, encrypted, derived, validated or exposed anywhere in the corpus,
in this evidence, or in the value directory. The member stays required, stays `type: string`,
and keeps `sensitivity: {kind: credential, when: always}`. Because the declaration is exactly
`opaque_binding`, the member carries one instruction on the form instead of being
withheld; every other always-credential request member in the corpus stays withheld. How the MCP
refuses a missing, malformed or value-shaped binding input is its own matter, not a corpus fact.

## Service behaviour

For a data source on a SQL source that takes Microsoft Entra sign-in (a Fabric warehouse, a
lakehouse SQL analytics endpoint, a mirrored database's SQL endpoint, a SQL database in Fabric
and an Eventhouse), the service accepts `credentialType` `OAuth2` with `useCallerAADIdentity`
`true`, `useEndUserOAuth2Credentials` `false` and an empty `credentials` value (200), and a
paginated report on that data source then renders, also when single sign-on was on before;
where the report shows the identity it ran under, it is that of the user who runs it. When
`useEndUserOAuth2Credentials` is left out, a data source with single sign-on on keeps it: the
call answers 200, a read of the data source still shows single sign-on, and an export of the
report is still refused at start with 400 `InvalidRequest`. With `useCallerAADIdentity` `true`,
any `credentials` value that is not empty is refused with 400 `InvalidRequest`; for
`{"credentialData":[]}` the message says the setting requires the credential type to be OAuth2,
although `credentialType` is `OAuth2`. A stored Azure SQL access
token (`credentialType` `OAuth2`, an `accessToken` entry, single sign-on off) is also accepted,
but what a paginated report on the data source then does is not consistent: on the same kinds of
source it has both rendered and failed with `PaginatedReportInvalidDatasources`. The
caller-identity setting does not depend on a stored token. On 2026-12-28 (UTC), in a development
tenant, one export 63 minutes after it was set, without a renewal, still held all rows. A longer
time was not tested.

On a file source the same setting was tried once, on 2026-11-22, in a development tenant. The source was a CSV file in a lakehouse's Files, read by an Import semantic model through `AzureStorage.DataLake` on the OneLake `dfs` endpoint. The model's data source listed `datasourceType` `AzureDataLakeStorage`. The service accepted `credentialType` `OAuth2` with `useCallerAADIdentity` `true`, `useEndUserOAuth2Credentials` `false` and an empty `credentials` value (200). An on-demand refresh, started through the API by the same signed-in user, then completed, and the model held the file's rows. A read of the data source shows `credentialType` `OAuth2` but not `useCallerAADIdentity`, so the refresh is what shows the setting took effect. Not tried: a scheduled refresh, a refresh by another user, and any other file or storage source.

## SQL token fill

The contract declares that `credentialDetails.credentials` takes the signed-in user's Azure SQL
access token, which the consumer fills in when the request is sent, inside
`{"credentialData":[{"name":"accessToken","value":…}]}`, with `credentialType` `OAuth2`,
`useEndUserOAuth2Credentials` `true` and `useCallerAADIdentity` `false` in the same request. The
client never supplies the token.

The service stores such a token (200) for a data source on a Fabric warehouse, a lakehouse SQL analytics endpoint, a mirrored database's SQL endpoint, a SQL database in Fabric and an Eventhouse. With single sign-on off, a
stored token is the credential every viewer's query uses, which on a SQL database or a Kusto
source lets a DirectQuery model read as the signed-in user for everyone; the declaration
therefore turns single sign-on on, so each viewer connects as themselves. A data source with
single sign-on on still refuses to export a paginated report unless the export request itself
carries the user's token (`power-bi/207`, `280`). Turning single sign-on on with an empty
`credentials` value is refused. The complete `credentials` value with a token is about 2,500
bytes, within the 4,096-byte bound. The service does not check the token's audience when it
stores it for a SQL source; a Kusto source does.

## Whose access a paginated report uses

The sign-in belongs to the data source: a paginated report made later on the same source showed
its rows at once. What a viewer other than the caller sees was not tested. The note warns because
the setting uses the calling owner's access token.
