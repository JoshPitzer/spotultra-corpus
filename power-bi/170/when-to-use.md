---
plane: PowerBI
spotultra_id: "170"
operation_id: Datasets_TakeOverInGroup
capability: semantic-models/dataset-gateways/take-over
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.TakeOver
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 170 — Datasets_TakeOverInGroup

## Use this when

- The original owner of a workspace dataset's gateway or data source connections has left the organization or lost access, and you need to become the new owner so refreshes and connection changes continue to work.
- You're consolidating ownership of several datasets in a workspace under a single service account or service principal for easier maintenance.
- A dataset's connection-related operations are failing because its recorded owner no longer has valid credentials, and you need to take over ownership before repointing its gateway or data sources.
- You're reorganizing who administers a set of datasets in a specific group workspace and need to formally transfer ownership to yourself.
