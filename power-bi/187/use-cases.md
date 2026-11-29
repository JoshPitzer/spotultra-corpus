---
plane: PowerBI
spotultra_id: "187"
operation_id: Datasets_GetTablesInGroup
capability: semantic-models/dataset-tables/get-tables
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/tables
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 187 — Datasets_GetTablesInGroup

## 1. Checking a team push dataset's schema before a shared automation pushes rows

A shared automation service that streams data into a push dataset living in a team workspace needs to confirm the exact columns and data types Power BI currently expects, using the workspace ID and dataset ID together. This operation returns the full table list with each table's schema for that workspace's dataset.

## 2. Auditing tables in a shared workspace's push dataset

An administrator with access to a specific workspace wants to inventory the tables defined in a push dataset owned by that workspace, including hidden tables and descriptions.

## 3. Confirming a group-scoped table's measures before building on them

Before extending a report that references a DAX measure defined on a push-dataset table in a specific workspace, someone wants to confirm the measure name and expression are what they expect by listing that workspace's dataset tables.
