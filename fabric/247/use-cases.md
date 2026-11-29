---
plane: Fabric
spotultra_id: "247"
operation_id: Items_UpdateEnvironment
capability: spark/environment/update
method: PATCH
path: /v1/workspaces/{workspaceId}/environments/{environmentId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 247 — Items_UpdateEnvironment

## 1. Renaming an environment after a team reorganization

A team that owns a Spark environment gets renamed, and its environment's display name needs to match the new team name so other workspace users can find it. Updating the environment's `displayName` keeps the item's name in sync without disturbing its libraries or settings.

## 2. Correcting a typo in an environment's description

Someone notices a typo or outdated wording in an environment's description and wants it fixed. Sending an updated `description` corrects the text immediately.

## 3. Standardizing environment descriptions for governance

A platform team runs a periodic pass over workspace environments to ensure each one's description states its owning team and purpose, per an internal naming policy. Updating each environment's `description` field brings it into compliance with the policy.
