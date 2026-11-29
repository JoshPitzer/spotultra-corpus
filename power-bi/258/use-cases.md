---
plane: PowerBI
spotultra_id: "258"
operation_id: Pipelines_DeployAll
capability: deployment-lifecycle/deploy-pipeline/deploy-all
method: POST
path: /v1.0/myorg/pipelines/{pipelineId}/deployAll
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 258 — Pipelines_DeployAll

## 1. Promoting a completed sprint from Development to Test

A team finishes a round of work across many reports, datasets, and dashboards in the Development stage and wants the whole stage validated together in Test. Deploy all moves the entire supported set forward in one call, rather than requiring the caller to enumerate every item.

## 2. Releasing a fully validated stage to Production

After QA signs off on everything sitting in the Test stage, the caller deploys the whole stage into Production, confident that nothing supported was left behind because no item list needs to be assembled.

## 3. Bootstrapping a new target workspace from an existing stage

A pipeline gains a new, empty target stage that has no workspace yet. The caller supplies the new workspace's name and capacity in the deploy-all request, so the workspace is created and populated with everything the source stage supports in a single operation.
