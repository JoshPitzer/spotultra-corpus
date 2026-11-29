---
plane: PowerBI
spotultra_id: "130"
operation_id: Gateways_AddDatasourceUser
capability: user-access/datasource-users/add
method: POST
path: /v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}/users
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 130 — Gateways_AddDatasourceUser

## 1. Granting a dataset owner access to the underlying gateway data source

A dataset that connects through an on-premises gateway keeps failing to refresh because its owner lacks access to the underlying data source. Adding that user's email address with Read access resolves the missing permission.

## 2. Enabling a service principal to override effective identity for embedded reports

An application using Power BI Embedded needs its service principal to query an on-premises Analysis Services source under different end-user identities. Adding the service principal with ReadOverrideEffectiveIdentity access enables that capability.

## 3. Onboarding a new report consumer to a gateway-connected data source

A new team member needs to view a report whose dataset connects through a gateway, and access to the data source itself is required for the connection to work. Adding that user's email with Read access grants the needed permission.
