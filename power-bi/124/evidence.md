---
plane: PowerBI
spotultra_id: "124"
operation_id: Gateways_CreateDatasource
capability: gateways/gateway-datasources/create
method: POST
path: /v1.0/myorg/gateways/{gatewayId}/datasources
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 124 — Gateways_CreateDatasource

## Spec source

`tools/sources/authoring/gateways/actions/gateway-datasources.json` — the operation located by `"x-spotultra-spotultra-id": "124"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/gateways/actions/gateway-datasources.json` (spec record)

Creates a new data source on the specified on-premises gateway. (`paths["/v1.0/myorg/gateways/{gatewayId}/datasources"]["post"].summary`)
Permissions: supports only on-premises gateways, and the user must have gateway admin permissions. (`paths["/v1.0/myorg/gateways/{gatewayId}/datasources"]["post"].description`)
Required Scope: Dataset.ReadWrite.All. (`paths["/v1.0/myorg/gateways/{gatewayId}/datasources"]["post"].description`)
Limitations: Virtual network (VNet) and Cloud gateways aren't supported; OAuth2 as a credential type isn't supported. (`paths["/v1.0/myorg/gateways/{gatewayId}/datasources"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/gateways/create-datasource

On-premises data source credentials must be encrypted: the `encryptedConnection` parameter must be set to `Encrypted` and credentials encrypted using the gateway public key.
Request: `POST https://api.powerbi.com/v1.0/myorg/gateways/{gatewayId}/datasources`.
Request body (`PublishDatasourceToGatewayRequest`, all required): `dataSourceType`, `connectionDetails`, `dataSourceName`, and `credentialDetails` (itself requiring `credentialType`, `credentials`, `encryptedConnection`, `encryptionAlgorithm`, `privacyLevel`; optional `useCallerAADIdentity` and `useEndUserOAuth2Credentials`).
Response: 201 Created, returning the created `GatewayDatasource` object with fields `id`, `gatewayId`, `datasourceName`, `datasourceType`, `connectionDetails`, `credentialType`, and `credentialDetails`.

## Credential binding

### Captured source

The shared `CredentialDetails` definition — reached by this operation and its sibling alone —
declares `credentials` as a required string, and `credential-material.json` marks it
always-credential. Both are preserved: the classification is not removed, weakened or restated.
The source also carries an opaque-binding declaration on that property, bounded at 4,096
decoded bytes, so the agent-facing input never holds a secret. It takes a value that carries no
password, key, token, secret or `credentialData` value, given as it is, or the name of an
application-owned credential binding. The MCP does not carry a gateway credential.

### Boundary

No credential byte is placed, encrypted, derived, validated or exposed anywhere in the corpus,
in this evidence, or in the value directory. The member stays required, stays `type: string`,
and keeps `sensitivity: {kind: credential, when: always}`. Because the declaration is exactly
`opaque_binding`, the member carries one instruction on the form instead of being
withheld; every other always-credential request member in the corpus stays withheld. How the MCP
refuses a missing, malformed or value-shaped binding input is its own matter, not a corpus fact.
