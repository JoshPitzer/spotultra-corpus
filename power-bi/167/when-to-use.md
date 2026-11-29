---
plane: PowerBI
spotultra_id: "167"
operation_id: Datasets_DiscoverGatewaysInGroup
capability: semantic-models/dataset-gateways/discover-gateways
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.DiscoverGateways
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 167 — Datasets_DiscoverGatewaysInGroup

## Use this when

- You manage a dataset in a team or shared workspace with an on-premises connection and need to find out which gateways it could bind to before choosing one.
- You want to check a workspace dataset's gateway connectivity status before troubleshooting a refresh failure.
- You need a gateway's ID to use in a subsequent bind-to-gateway-in-group call for a workspace dataset.
- You're automating gateway discovery for workspace datasets using a service principal.
- You want to confirm whether a workspace dataset even has an on-premises connection, since a cloud-only dataset returns an empty gateway list.
