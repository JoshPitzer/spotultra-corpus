---
plane: PowerBI
spotultra_id: "161"
operation_id: Datasets_PostDatasetInGroup
capability: semantic-models/semantic-model/create
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 161 — Datasets_PostDatasetInGroup

## 1. Provisioning a shared streaming dataset for a team

A data engineering team wants a live operations dashboard that the whole team can view. They create a push dataset directly in the team's shared workspace so reports built by anyone on the team can bind to it.

## 2. Setting up a customer-specific dataset in an embedded scenario

An ISV building a Power BI Embedded solution creates a push dataset inside the workspace dedicated to one customer tenant, keeping that customer's streamed data isolated from other tenants' workspaces.

## 3. Standing up a rolling-retention dataset for a shared dashboard

A team wants a shared dashboard that only shows the last day of activity. They create the push dataset in their workspace with `defaultRetentionPolicy=basicFIFO` so old data automatically rolls off as new rows are pushed.
