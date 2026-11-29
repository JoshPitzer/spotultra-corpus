---
plane: PowerBI
spotultra_id: "129"
operation_id: Gateways_GetDatasourceUsers
capability: user-access/datasource-users/list
method: GET
path: /v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}/users
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 129 — Gateways_GetDatasourceUsers

## 1. Auditing who can use a gateway data source

A gateway admin wants to confirm exactly which users and apps are allowed to use a particular data source registered on the gateway before granting anyone else access. Listing the data source's users shows every current principal and their access right.

## 2. Troubleshooting a failed dataset refresh

A dataset refresh through a gateway is failing for a specific user, and the admin needs to check whether that user actually has access to the underlying data source. Listing the data source's users confirms whether the user's access exists and what right it carries.

## 3. Verifying a service principal's override rights before an embedded scenario

Before relying on a service principal to override the effective identity for a Power BI Embedded scenario against an on-premises Analysis Services source, an admin wants to confirm that principal already has ReadOverrideEffectiveIdentity access. Listing the data source's users surfaces that principal's exact access right.
