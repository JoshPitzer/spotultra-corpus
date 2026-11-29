---
plane: PowerBI
spotultra_id: "258"
operation_id: Pipelines_DeployAll
capability: deployment-lifecycle/deploy-pipeline/deploy-all
method: POST
path: /v1.0/myorg/pipelines/{pipelineId}/deployAll
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 258 — Pipelines_DeployAll

## Use this when

- An entire stage of a Power BI deployment pipeline is ready to move forward as a whole, without picking through it item by item.
- The Development stage's full body of work needs to be promoted into Test in a single request.
- A validated Test stage should be released to Production in its entirety.
- A new target workspace needs to be created and populated with everything currently supported in the source stage.
- The target workspace's org app should be refreshed with the full set of newly deployed items in the same operation.
- Content needs to move backward, from a later stage into an earlier empty one, carrying the whole stage rather than selected items.
- A deployment note should record that the entire stage — not a partial set — was promoted.
