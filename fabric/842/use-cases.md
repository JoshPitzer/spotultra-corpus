---
plane: Fabric
spotultra_id: "842"
operation_id: Items_UpdatePolicySetDefinition
capability: policy-sets/policy-set/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/policySets/{policySetId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 842 — Items_UpdatePolicySetDefinition

## 1. Deploying from source control

A pipeline takes the committed definition and applies it to the policy set with fabric/842, then reads the rules with fabric/786 to verify.

## 2. Restoring a backup

After a bad change, a developer restores the definition saved earlier with fabric/839 by passing it to fabric/842.

## 3. Syncing two workspaces

A team exports the definition from the reference workspace with fabric/839 and overwrites the copy in another workspace with fabric/842.
