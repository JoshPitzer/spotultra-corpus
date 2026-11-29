---
plane: PowerBI
spotultra_id: "130"
operation_id: Gateways_AddDatasourceUser
capability: user-access/datasource-users/add
method: POST
path: /v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}/users
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 130 — Gateways_AddDatasourceUser

## Use this when

- You're a gateway admin and need to give a user permission to use a data source registered on your on-premises data gateway.
- A new dataset that connects through the gateway needs its owner added to the underlying data source before a refresh will succeed.
- You need to grant a service principal ReadOverrideEffectiveIdentity access to an on-premises Analysis Services data source for a Power BI Embedded scenario.
- You want to update the access right an existing user already has on a gateway data source, such as raising it to allow overriding effective identity.
- You're onboarding a new user to a report that relies on a gateway connection and they need direct access to the data source itself.
