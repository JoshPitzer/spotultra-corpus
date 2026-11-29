---
plane: Fabric
spotultra_id: "524"
operation_id: OneLakeSettings_ModifyDefaultTier
capability: onelake/settings/modify-default-tier
method: POST
path: /v1/workspaces/{workspaceId}/onelake/settings/modifyDefaultTier
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 524 — OneLakeSettings_ModifyDefaultTier

## 1. Reducing storage spend on cold data

A workspace admin notices that most files in a workspace are rarely accessed after ingestion and are currently defaulting to the Hot tier, driving up storage costs. They call this operation with `defaultTier=Cool` to move all untiered files to the cheaper Cool tier, accepting the higher per-transaction cost and the 30-day minimum storage duration in exchange for lower ongoing storage charges.

## 2. Reverting to Hot tier for a frequently accessed workspace

An admin finds that a workspace previously set to Cold tier now holds data that is being queried constantly, so transaction costs have become the bigger expense. They call this operation with `defaultTier=Hot` to move untiered files back to the Hot tier, which has the lowest transaction cost.

## 3. Standardizing tier policy after workspace reorganization

As part of a broader data-lifecycle cleanup, an admin wants every untiered file in a specific workspace to land in the Cold tier by policy going forward. They call this operation with `defaultTier=Cold`, and the response confirms the new default tier was applied.
