---
plane: PowerBI
spotultra_id: "167"
operation_id: Datasets_DiscoverGatewaysInGroup
capability: semantic-models/dataset-gateways/discover-gateways
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.DiscoverGateways
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 167 — Datasets_DiscoverGatewaysInGroup

## Operation

GET `/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.DiscoverGateways` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation lists the on-premises data gateways that a dataset in a specific named group workspace, identified by `groupId`, could be bound to — candidates, not an existing binding. It is only meaningful for datasets that have at least one on-premises connection; for a dataset with only cloud data sources, it returns an empty list.

This is the discovery step that typically precedes actually binding a workspace-owned dataset to a gateway: it tells the caller which gateways are eligible before they choose one.

## What it returns or changes

This is a read-only call; it changes no tenant state. The response is an OData-wrapped array (`Gateways`) of `Gateway` entries. Each entry reports the gateway's `id`, `name`, `type`, `gatewayAnnotation` (gateway metadata in JSON format), `publicKey` (exponent and modulus), and `gatewayStatus` (its connectivity status).

## Who can call it and at what scope

The results are scoped to a single dataset within the specified group workspace (`groupId`), not the caller's My workspace — it returns which gateways that specific dataset could bind to. The required delegated scope is `Dataset.Read.All`. Unlike the My-workspace-scoped variant, this call can also be made by a service principal profile.

## Limitations

Only relevant to datasets with at least one on-premises connection; datasets with cloud-only connections return an empty list.
