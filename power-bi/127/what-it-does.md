---
plane: PowerBI
spotultra_id: "127"
operation_id: Gateways_UpdateDatasource
capability: gateways/gateway-datasources/update
method: PATCH
path: /v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}
host: api.powerbi.com
is_write: true
document: what-it-does
note: useCallerAADIdentity true stores the caller's own access on the data source, for every report on it. Others who open those reports may then see data through it: tell the person before sending.
---

# PowerBI 127 — Gateways_UpdateDatasource

## Operation

PATCH `/v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation updates the credentials of one existing data source that is already registered on a gateway. It targets a single data source, identified by its data source ID, on a single gateway, identified by its gateway ID; both IDs are supplied as path parameters. It does not create the data source, list data sources, or delete one — it only changes the credential material that the gateway uses to connect to the underlying data source.

The credentials are replaced by sending a `credentialDetails` object in the request body: a credential type (Basic, Windows, Anonymous, OAuth2, Key, SAS, or KeyPair), the credential payload itself, whether the connection to the data source should be encrypted, the encryption algorithm to use, the privacy level for the source, and optional flags controlling whether the caller's own Azure AD identity or the end user's Azure AD identity should be used instead of stored credentials. On-premises credentials must be encrypted with the gateway's public key before they are sent.

Switching a data source away from single sign-on to another credential type requires explicitly setting `useEndUserOAuth2Credentials` to `false` in the same call.

To have a data source on a SQL source that takes Microsoft Entra sign-in connect with the caller's own identity, the call sets `credentialType` to `OAuth2`, `useCallerAADIdentity` to `true`, `useEndUserOAuth2Credentials` to `false` and `credentials` to an empty string: no password, key or access token is sent. Without `useEndUserOAuth2Credentials` set to `false`, a data source that had single sign-on keeps it, and an export of a paginated report on it is still refused. With `useCallerAADIdentity` set to `true`, the service refuses any `credentials` value that is not empty, `{"credentialData":[]}` included. A password, key or token is never typed into `credentials`; it is sent only from a credential binding set up on the person's machine, and the input then holds the binding's name.

The `credentials` input can also take the signed-in user's Azure SQL access token, filled in by the consumer when the request is sent rather than supplied by the client; with it the call turns single sign-on on (`useEndUserOAuth2Credentials` `true`, `useCallerAADIdentity` `false`, `credentialType` `OAuth2`).


## What it returns or changes

A successful call changes the stored credentials (and related connection settings such as encryption and privacy level) for the targeted data source and returns 200 OK with no response body. Notable optional request fields are `useCallerAADIdentity`, which configures the data source to use the calling owner's OAuth access token, and `useEndUserOAuth2Credentials`, which configures the data source to use the connecting end user's identity for single sign-on scenarios; the two are normally mutually exclusive.

## Who can call it and at what scope

Effects are scoped to the single data source named in the path, not tenant-wide. For on-premises gateways, the caller must have gateway admin permissions on that gateway. For cloud data sources, the caller must be the data source owner (ownership can be transferred first via the Datasets or Paginated reports Take Over APIs). The call can be made by a user or by a service principal profile. The required delegated scope is Dataset.ReadWrite.All.

## Limitations

When OAuth credentials are set through this API, no refresh token is incorporated, so the credentials remain usable for only one hour. With `useCallerAADIdentity` `true`, one export 63 minutes after the call still succeeded; a longer time was not tested. Virtual network (VNet) gateways aren't supported. SAS Token credentials are supported only with AzureBlobStorage and AzureDataLakeStorage data sources.
