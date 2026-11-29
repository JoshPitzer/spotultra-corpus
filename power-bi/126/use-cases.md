---
plane: PowerBI
spotultra_id: "126"
operation_id: Gateways_GetDatasource
capability: gateways/gateway-datasources/get
method: GET
path: /v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 126 — Gateways_GetDatasource

## 1. Confirming a newly published data source

An administrator just created a data source on a gateway and wants to confirm it was registered with the correct connection details and credential type before pointing a dataset at it. They retrieve that one data source by its ID to verify its configuration.

## 2. Checking a data source's settings before updating it

Before changing the credentials on a data source, an administrator retrieves its current details to confirm which credential type and connection settings are in place, so the update reflects the right starting point.

## 3. Looking up a single data source in an automated script

A script that already holds a specific data source's ID needs to fetch that data source's name and type to display in a report, without requesting the entire list of data sources on the gateway.
