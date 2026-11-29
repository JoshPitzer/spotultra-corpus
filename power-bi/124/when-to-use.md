---
plane: PowerBI
spotultra_id: "124"
operation_id: Gateways_CreateDatasource
capability: gateways/gateway-datasources/create
method: POST
path: /v1.0/myorg/gateways/{gatewayId}/datasources
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 124 — Gateways_CreateDatasource

## Use this when

- You need to publish a new on-premises data connection to a gateway so a dataset can refresh through it.
- You're onboarding a new SQL Server, Analysis Services, or other supported source and need it registered on your gateway.
- You want to programmatically add a data source to a gateway instead of doing it through the Power BI service UI.
- You're scripting the setup of a gateway's data sources as part of provisioning a new environment.
- You need to register a data source with encrypted credentials on an on-premises gateway ahead of connecting a dataset to it.
