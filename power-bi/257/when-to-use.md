---
plane: PowerBI
spotultra_id: "257"
operation_id: Pipelines_SelectiveDeploy
capability: deployment-lifecycle/deploy-pipeline/selective-deploy
method: POST
path: /v1.0/myorg/pipelines/{pipelineId}/deploy
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 257 — Pipelines_SelectiveDeploy

## Use this when

- Only a handful of reports or dashboards from a pipeline stage are ready to go forward, while the rest should stay behind for now.
- A specific dataset or dataflow needs to be promoted from Development to Test without touching anything else in that stage.
- Approved paginated reports or datamarts need to move into Production while unrelated in-progress items in the same stage are left alone.
- The deployment should attach a note explaining exactly which items were promoted and why.
- A previous deployment failed to overwrite a target item and the deployment needs to be retried with explicit permission to overwrite it this time.
- Content needs to be deployed backward from a later stage into an earlier one, but only for the specific items chosen.
- The target workspace's org app should be refreshed with the newly deployed items as part of the same deployment.
