---
plane: PowerBI
spotultra_id: "91"
operation_id: Datasets_PostDataset
capability: semantic-models/semantic-model/create
method: POST
path: /v1.0/myorg/datasets
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 91 — Datasets_PostDataset

## 1. Prototyping a personal push dataset

A developer wants to quickly test streaming a live sensor feed into a Power BI report. They define a simple table schema in the request body and create it as a push dataset in their own My Workspace, without designing anything in Power BI Desktop.

## 2. Setting up a rolling-window dataset

An integration that only cares about the most recent day of data creates a push dataset with `defaultRetentionPolicy=basicFIFO`, so old rows are automatically dropped as new ones are pushed in.

## 3. Standing up a personal dataset for the Add Rows API

Before an application can start streaming rows via the Add Rows API, it first creates the target push dataset in My Workspace with this operation, defining the table and column schema the streamed rows must match.
