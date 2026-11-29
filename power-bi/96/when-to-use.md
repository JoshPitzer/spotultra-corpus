---
plane: PowerBI
spotultra_id: "96"
operation_id: Datasets_DiscoverGateways
capability: semantic-models/dataset-gateways/discover-gateways
method: GET
path: /v1.0/myorg/datasets/{datasetId}/Default.DiscoverGateways
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 96 — Datasets_DiscoverGateways

## Use this when

- You own a dataset in your own My workspace with an on-premises connection and need to find out which gateways it could bind to before choosing one.
- You want to check a personal dataset's gateway connectivity status before troubleshooting a refresh failure.
- You need a gateway's ID to use in a subsequent bind-to-gateway call for a personal dataset.
- You want to confirm whether a personal dataset even has an on-premises connection, since a cloud-only dataset returns an empty gateway list.
- You're reviewing a personal dataset's public key information for a gateway it could connect to.
