---
plane: PowerBI
spotultra_id: "4"
operation_id: EmbedToken_GenerateToken
capability: semantic-models/dataset-tokens/generate-token-multi
method: POST
path: /v1.0/myorg/GenerateToken
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 4 — EmbedToken_GenerateToken

## 1. Embedding a customer view with one report bound to two datasets

A customer-facing dashboard shows a single report that's dynamically bound to two different datasets, each with its own row-level security identity, so one embed token covering both datasets and the report is generated for the session.

## 2. Embedding a paginated report backed by a Power BI dataset

An application embeds a paginated report whose data source is a Power BI dataset, and needs a single token that grants access to both the paginated report and the dataset it draws from.

## 3. Letting an embedded report be saved to a customer's workspace

A "bring your own data" embedding scenario lets a customer save a copy of the report they're viewing into one of their own designated workspaces, so the token is generated with those workspaces listed as target workspaces alongside the report and dataset.
