---
plane: Fabric
spotultra_id: "481"
operation_id: Endpoint_UpdateMLModelEndpoint
capability: ml/model-endpoint/update
method: PATCH
path: /v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 481 — Endpoint_UpdateMLModelEndpoint

## 1. Promoting a newly trained model version to production

After validating a new model version, a data scientist wants scoring requests sent to the model's default endpoint to now be answered by that version. Updating the endpoint's `defaultVersionName` makes the new version the one served by default.

## 2. Rolling back after a problematic deployment

A newly promoted model version starts producing bad predictions in production, and the team needs to revert quickly to the last known-good version. Updating the endpoint's default version name back to the previous version restores the earlier behavior.

## 3. Clearing the default version assignment

A team decommissioning automatic default scoring for a model wants no version to answer default requests until a new one is explicitly chosen. Setting `defaultVersionAssignmentBehavior` to `NotConfigured` removes the standing default assignment.
