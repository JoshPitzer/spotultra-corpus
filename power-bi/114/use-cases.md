---
plane: PowerBI
spotultra_id: "114"
operation_id: Datasets_GetTables
capability: semantic-models/dataset-tables/get-tables
method: GET
path: /v1.0/myorg/datasets/{datasetId}/tables
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 114 — Datasets_GetTables

## 1. Checking a push dataset's current schema before streaming new rows

An application that streams data into a My Workspace push dataset wants to confirm the exact column names and data types Power BI currently expects before sending a new batch of rows. Listing the dataset's tables returns each table's `columns` array with names and data types, letting the caller validate its payload shape against the live schema.

## 2. Auditing which tables exist in a push dataset

A developer maintaining an automation script that manages a personal push dataset wants a quick inventory of every table currently defined in it, including any hidden ones. Calling this operation returns the full list of tables along with each one's `isHidden` flag and description.

## 3. Confirming a table's measures before referencing them

Before writing a report or automation that depends on a DAX measure defined on a push-dataset table, someone wants to confirm the measure's name and expression are what they expect. Listing the dataset's tables returns each table's `measures` array, including the measure name and its DAX expression.
