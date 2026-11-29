---
plane: PowerBI
spotultra_id: "100"
operation_id: Datasets_UpdateParameters
capability: semantic-models/dataset-datasources/update-parameters
method: POST
path: /v1.0/myorg/datasets/{datasetId}/Default.UpdateParameters
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 100 — Datasets_UpdateParameters

## 1. Flipping an environment parameter from test to production

A personal dataset's queries reference a `ServerName` parameter that currently points to a test SQL Server. The owner uses this operation to update `ServerName` to the production value, so the next refresh pulls from production without touching the query logic itself.

## 2. Adjusting a date-range cutoff parameter

A report owner wants a personal dataset to only load rows since a new cutoff date, and the dataset already defines a `FromDate` parameter for that purpose. This operation updates `FromDate` to the new value ahead of the next scheduled refresh.

## 3. Updating multiple related parameters in one call

A dataset in My workspace has both `DatabaseName` and `MaxId` parameters that need new values as part of a monthly data reload. This operation lets the owner send both updates together, up to 100 parameters per request, in a single call.
