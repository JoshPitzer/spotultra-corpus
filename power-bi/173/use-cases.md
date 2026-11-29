---
plane: PowerBI
spotultra_id: "173"
operation_id: Datasets_GenerateTokenInGroup
capability: semantic-models/dataset-tokens/generate-token
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/GenerateToken
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 173 — Datasets_GenerateTokenInGroup

## 1. Embedding Q&A against a single dataset

An application wants to let customers ask natural-language questions against one specific dataset in a specific workspace, so it generates an embed token scoped to that one dataset to power the embedded Q&A experience.

## 2. Granting create access for a new report on a known dataset

A customer-facing app lets a user build a brand-new report from an existing dataset, so it requests a token with `accessLevel` set to Create against that specific dataset in its workspace.

## 3. Applying row-level security to a single embedded dataset

An embedding scenario needs a viewer to see only the rows their identity is permitted to see within one dataset, so a token is generated for that dataset with the viewer's `EffectiveIdentity` included.
