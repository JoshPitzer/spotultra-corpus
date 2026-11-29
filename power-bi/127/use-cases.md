---
plane: PowerBI
spotultra_id: "127"
operation_id: Gateways_UpdateDatasource
capability: gateways/gateway-datasources/update
method: PATCH
path: /v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 127 — Gateways_UpdateDatasource

## 1. Rotating a database password

A database administrator changes the password on a SQL Server instance that a gateway data source connects to. Refreshes through that gateway start failing because the stored credentials are stale. Updating the data source's credentials with the new password restores refreshes without recreating the data source or touching the reports and datasets that depend on it.

## 2. Letting a paginated report on a SQL source run as the caller

A paginated report reads from a Fabric warehouse, and rendering or exporting it fails because its data source has no usable credential. Setting the data source's `credentialType` to `OAuth2`, `useCallerAADIdentity` to `true`, `useEndUserOAuth2Credentials` to `false` and `credentials` to an empty string makes it connect with the identity of whoever runs the report, whether or not it had single sign-on on before. No access token is passed or stored, so the setting does not depend on one, and with `useCallerAADIdentity` set to `true` the service refuses a non-empty `credentials` value.

## 3. Switching off single sign-on for a data source

A team decides a data source that used single sign-on should instead connect using a shared service account so that refreshes don't depend on individual end users' Azure AD identities. Updating the data source's credentials, setting `useEndUserOAuth2Credentials` to false and supplying the new credential type, moves the data source onto the new authentication approach.
