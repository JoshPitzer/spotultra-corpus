---
plane: PowerBI
spotultra_id: "172"
operation_id: Datasets_UpdateParametersInGroup
capability: semantic-models/dataset-datasources/update-parameters
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.UpdateParameters
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 172 — Datasets_UpdateParametersInGroup

## 1. Flipping an environment parameter from test to production in a shared workspace

A team dataset's queries reference a `ServerName` parameter that currently points to a test SQL Server. The dataset owner uses this operation to update `ServerName` to the production value for the dataset in its group workspace, so the next refresh pulls from production.

## 2. Automating parameter updates with a service principal

A scheduled automation running under a service principal needs to update a `DatabaseName` parameter on a workspace-owned dataset every time a new database is provisioned. This operation, which supports service principal callers, performs the update in that dataset's group workspace.

## 3. Updating multiple related parameters in one call

A dataset shared in a team workspace has both `DatabaseName` and `MaxId` parameters that need new values as part of a monthly data reload. This operation lets the owner send both updates together, up to 100 parameters per request, in a single call.
