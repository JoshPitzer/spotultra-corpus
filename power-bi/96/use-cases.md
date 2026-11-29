---
plane: PowerBI
spotultra_id: "96"
operation_id: Datasets_DiscoverGateways
capability: semantic-models/dataset-gateways/discover-gateways
method: GET
path: /v1.0/myorg/datasets/{datasetId}/Default.DiscoverGateways
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 96 — Datasets_DiscoverGateways

## 1. Finding candidate gateways before binding a new dataset

A user just created a personal dataset that connects to an on-premises SQL Server and wants to know which installed gateways it could use. This operation returns the list of eligible gateways before the user picks one to bind to.

## 2. Checking a gateway's connectivity status during troubleshooting

A dataset owner notices scheduled refreshes are failing and wants to check whether the associated gateway shows as online. This operation returns the gateway's `gatewayStatus` alongside its identifying details.

## 3. Confirming a dataset has no on-premises dependency

Before decommissioning an on-premises gateway, an owner checks whether a personal dataset still depends on it. If the dataset is cloud-only, this operation returns an empty list, confirming there is nothing to migrate.
