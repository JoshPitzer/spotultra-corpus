---
plane: PowerBI
spotultra_id: "161"
operation_id: Datasets_PostDatasetInGroup
capability: semantic-models/semantic-model/create
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 161 — Datasets_PostDatasetInGroup

## Use this when

- You want to create a push dataset that lands directly in a shared, named team workspace rather than My Workspace.
- Multiple teammates need to consume or refresh the same push dataset, so it needs to live somewhere other than a personal workspace.
- You're setting up a dataset for a Power BI Embedded scenario that targets a specific customer's workspace.
- You need control over data retention (`defaultRetentionPolicy`) for a push dataset in a shared workspace.
- You're automating dataset provisioning as part of standing up a new team workspace.
