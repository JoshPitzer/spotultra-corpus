---
plane: Fabric
spotultra_id: "839"
operation_id: Items_GetPolicySetDefinition
capability: policy-sets/policy-set/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/policySets/{policySetId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 839 — Items_GetPolicySetDefinition

## 1. Version control for policy

A team exports the definition with fabric/839 after each change and commits the decoded parts to a repository.

## 2. Promoting a policy set

A team exports the definition from a test workspace with fabric/839 and creates the same policy set in production with fabric/836.

## 3. Back up before overwrite

Before replacing the content with fabric/842, a developer saves the current definition with fabric/839 so it can be restored.
