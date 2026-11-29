---
plane: PowerBI
spotultra_id: "252"
operation_id: Pipelines_GetPipelines
capability: deployment-lifecycle/deployment-pipelines/list
method: GET
path: /v1.0/myorg/pipelines
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 252 — Pipelines_GetPipelines

## 1. Finding a deployment pipeline's ID

A content owner remembers the name of a deployment pipeline they set up in Power BI but not its ID, and they need the ID to look up or change its details. Listing the deployment pipelines they can access surfaces the display name alongside the ID.

## 2. Taking inventory before a review

Before a periodic review of how content moves from development to production, a workspace administrator wants to see every deployment pipeline they have access to in Power BI, along with its description. This operation returns that full accessible set in one call.

## 3. Populating a pipeline picker

A tool built against the Power BI REST API that lets a person choose which deployment pipeline to work with needs a list of the pipelines available to the signed-in user. This operation supplies that list.
