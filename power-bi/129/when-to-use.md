---
plane: PowerBI
spotultra_id: "129"
operation_id: Gateways_GetDatasourceUsers
capability: user-access/datasource-users/list
method: GET
path: /v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}/users
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 129 — Gateways_GetDatasourceUsers

## Use this when

- You're a gateway admin and want to see who currently has access to a data source registered on your on-premises data gateway.
- You need to confirm whether a specific user or app has been granted access to use a gateway data source before troubleshooting a dataset refresh.
- You're auditing a data source's access before adding or removing users, to know exactly who is on the list today.
- You want to check whether a service principal has ReadOverrideEffectiveIdentity rights on an on-premises Analysis Services data source used for Power BI Embedded.
- You need the full list of principals with access to a gateway data source as an input before deciding who to add or remove.
