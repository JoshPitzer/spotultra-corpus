---
plane: PowerBI
spotultra_id: "26"
operation_id: Datasets_GetDatasourcesAsAdmin
capability: tenant-inventory-audit/admin-datasets/datasources
method: GET
path: /v1.0/myorg/admin/datasets/{datasetId}/datasources
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 26 — Datasets_GetDatasourcesAsAdmin

## 1. Confirming gateway dependency before a gateway retirement

A Fabric administrator is planning to retire an on-premises data gateway and needs to know which datasets depend on it. This operation returns a dataset's data sources including the `gatewayId` each one is bound to, without needing personal access to the dataset.

## 2. Reviewing a dataset's data source footprint

An administrator wants to see exactly which servers and databases a specific dataset connects to as part of a security review. This operation returns each data source's `connectionDetails`, including server and database, for that dataset.

## 3. Troubleshooting a refresh failure

An administrator is investigating why a dataset's scheduled refresh is failing and needs to confirm its exact data source configuration first. This operation returns the dataset's data sources, including `datasourceType` and `gatewayId`, so the administrator can rule out a source or gateway misconfiguration.
