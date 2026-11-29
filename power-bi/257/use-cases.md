---
plane: PowerBI
spotultra_id: "257"
operation_id: Pipelines_SelectiveDeploy
capability: deployment-lifecycle/deploy-pipeline/selective-deploy
method: POST
path: /v1.0/myorg/pipelines/{pipelineId}/deploy
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 257 — Pipelines_SelectiveDeploy

## 1. Promoting only the approved reports to Production

A review of the Test stage clears three reports for release while several others remain under review. The caller lists just those three reports' source IDs and deploys them into Production, leaving the unapproved items behind in Test.

## 2. Moving a single updated dataset forward

A dataset was refreshed and corrected in Development and needs to move into Test on its own, without carrying along unrelated dashboards or dataflows that are still mid-change. Selective deploy lets the caller name just that one dataset.

## 3. Re-deploying one item with overwrite permission after a failed attempt

A previous deployment of a datamart failed because the target item already existed and overwriting wasn't allowed. The caller re-issues the deployment for that datamart alone, this time setting the item's deployment options to allow the overwrite, without re-deploying anything else in the stage.
