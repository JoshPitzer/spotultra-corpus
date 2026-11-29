---
plane: Fabric
spotultra_id: "841"
operation_id: PolicyRules_Replace_Policy_Rules_By_Policy_(beta)
capability: policy-sets/policy-rules/replace-by-policy
method: POST
path: /v1/workspaces/{workspaceId}/policySets/{policySetId}/policyRules/replaceByPolicy?beta=true
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 841 — PolicyRules_Replace_Policy_Rules_By_Policy_(beta)

## 1. Declarative rule sync

A pipeline holds the desired `ItemCreation` rules in a file and applies them with fabric/841, then confirms with fabric/786.

## 2. Filling a new tenant policy set

A team creates a policy set with fabric/836, sets its `WorkspaceSettingsEditing` rules with fabric/841, and a Fabric administrator activates it with fabric/810.

## 3. Rewriting a policy

A governance lead reads the current rules with fabric/786, builds a new full list, and replaces them with fabric/841.
