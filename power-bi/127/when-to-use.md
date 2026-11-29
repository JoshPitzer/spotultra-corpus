---
plane: PowerBI
spotultra_id: "127"
operation_id: Gateways_UpdateDatasource
capability: gateways/gateway-datasources/update
method: PATCH
path: /v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 127 — Gateways_UpdateDatasource

## Use this when

- A data source's password, key, or token has changed and the gateway needs the new credentials to keep refreshing successfully.
- A data source on a SQL source that takes Microsoft Entra sign-in, such as a paginated report's data source on a Fabric warehouse, should connect with the caller's own identity instead of a stored credential: `credentialType` `OAuth2`, `useCallerAADIdentity` `true`, `useEndUserOAuth2Credentials` `false` and an empty `credentials` value.
- A data source needs to switch from single sign-on to a different credential type such as Basic or OAuth2.
- A data source that used single sign-on needs to be reconfigured to use the caller's own Azure AD identity instead of the end user's identity, or vice versa.
- An on-premises data source's encrypted credentials need to be re-submitted after rotating a secret.
- A data source's connection encryption or privacy level setting needs to change without recreating the data source.
