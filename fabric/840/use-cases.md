---
plane: Fabric
spotultra_id: "840"
operation_id: PolicyRules_Create_Policy_Rule_(beta)
capability: policy-sets/policy-rules/create
method: POST
path: /v1/workspaces/{workspaceId}/policySets/{policySetId}/policyRules?beta=true
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 840 — PolicyRules_Create_Policy_Rule_(beta)

## 1. Building a capacity policy

A team creates a policy set with fabric/836, adds an `ItemCreation` rule with fabric/840, and a capacity admin activates it with fabric/837.

## 2. Adding a rule to an active policy

A governance lead adds a `WorkspaceSettingsEditing` rule to an existing policy set with fabric/840 and lists the result with fabric/786.

## 3. Scripted rule setup

A script creates several rules with fabric/840 and reads each back with fabric/787 to confirm the stored conditions.
