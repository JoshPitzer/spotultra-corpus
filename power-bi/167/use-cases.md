---
plane: PowerBI
spotultra_id: "167"
operation_id: Datasets_DiscoverGatewaysInGroup
capability: semantic-models/dataset-gateways/discover-gateways
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.DiscoverGateways
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 167 — Datasets_DiscoverGatewaysInGroup

## 1. Finding candidate gateways before binding a workspace dataset

A dataset was just published to a team workspace and connects to an on-premises SQL Server. Before binding it, an admin calls this operation to see which installed gateways are eligible.

## 2. Checking a gateway's connectivity status for a workspace dataset

A workspace dataset's scheduled refreshes are failing, and an admin wants to check whether the associated gateway shows as online. This operation returns the gateway's `gatewayStatus` alongside its identifying details.

## 3. Automating gateway discovery for many workspace datasets

An automation running under a service principal needs to check, for each dataset in a workspace, which gateways it could bind to as part of a bulk gateway-migration script. This operation supplies that candidate list per dataset.
