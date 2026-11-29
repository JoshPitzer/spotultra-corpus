---
plane: PowerBI
spotultra_id: "124"
operation_id: Gateways_CreateDatasource
capability: gateways/gateway-datasources/create
method: POST
path: /v1.0/myorg/gateways/{gatewayId}/datasources
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 124 — Gateways_CreateDatasource

## Operation

POST `/v1.0/myorg/gateways/{gatewayId}/datasources` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation publishes a new data source to a specified on-premises data gateway, registering a connection (such as a SQL Server database or an Analysis Services model) so that datasets can be refreshed through that gateway. It supports only on-premises gateways.

The credentials supplied for the new data source must be encrypted before the call is made: the `encryptedConnection` field must be set to `Encrypted`, and the credential payload must be encrypted using the gateway's public key.

## What it returns or changes

On success, it creates a new data source resource on the specified gateway and returns the created `GatewayDatasource` object, including its newly assigned `id`, the `gatewayId` it now belongs to, its `datasourceName`, `datasourceType`, `connectionDetails`, and `credentialType`. The request body specifies the `dataSourceType`, `connectionDetails`, `dataSourceName`, and `credentialDetails` — the last of which sets the `credentialType`, whether the connection is `Encrypted`, the `encryptionAlgorithm` (`RSA-OAEP` for on-premises sources), and the `privacyLevel`. Optional flags `useCallerAADIdentity` and `useEndUserOAuth2Credentials` control whose Azure AD identity is used when connecting.

## Who can call it and at what scope

The caller must have gateway admin permissions on the target gateway, and the request must carry the Dataset.ReadWrite.All delegated scope. The effect is scoped to the specified gateway: it adds one new data source to that gateway, not tenant-wide.

## Limitations

Virtual network (VNet) gateways and cloud gateways aren't supported — only on-premises gateways. OAuth2 as a credential type isn't supported for this operation.
