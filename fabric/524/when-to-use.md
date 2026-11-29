---
plane: Fabric
spotultra_id: "524"
operation_id: OneLakeSettings_ModifyDefaultTier
capability: onelake/settings/modify-default-tier
method: POST
path: /v1/workspaces/{workspaceId}/onelake/settings/modifyDefaultTier
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 524 — OneLakeSettings_ModifyDefaultTier

## Use this when

- You want to lower ongoing OneLake storage costs for a workspace by moving untiered files to a cheaper access tier such as Cool or Cold.
- You want to move a workspace's untiered files to the Hot tier because they are accessed frequently and the higher transaction costs of Cool or Cold are not worth the storage savings.
- You are standardizing the default storage tier across a workspace as part of a cost or data-lifecycle policy, and need the change applied to all currently untiered files at once.
- You need to change the workspace-wide default tier and are prepared for the billable transactions that result from moving files between tiers.
- You want confirmation, in the response, of exactly which tier was applied after requesting a change.
