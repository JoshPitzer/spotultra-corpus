---
plane: PowerBI
spotultra_id: "124"
operation_id: Gateways_CreateDatasource
capability: gateways/gateway-datasources/create
method: POST
path: /v1.0/myorg/gateways/{gatewayId}/datasources
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 124 — Gateways_CreateDatasource

## 1. Registering a new database connection on a gateway

A gateway administrator has stood up a new on-premises SQL Server database that reports need to connect to through the gateway. They publish it as a new data source on the gateway, supplying the connection details and encrypted credentials, so datasets can be configured to use it.

## 2. Automating gateway setup during environment provisioning

A team scripting the rollout of a new on-premises gateway wants to register all of its data sources programmatically rather than clicking through the Power BI service UI for each one. This operation lets them create each data source with its connection details and credentials in a single API call.

## 3. Adding a data source for a new Analysis Services model

An administrator needs to connect Power BI to an on-premises Analysis Services model that wasn't previously reachable through the gateway. They create a new data source of type AnalysisServices on the gateway, encrypting the credentials with the gateway's public key as required.
