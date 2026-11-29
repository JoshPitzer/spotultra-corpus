---
plane: Fabric
spotultra_id: "520"
operation_id: OneLakeLifecyclePolicy_ExportPolicy
capability: onelake/lifecycle-policy/export
method: POST
path: /v1/workspaces/{workspaceId}/onelake/lifecycle/exportPolicy
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 520 — OneLakeLifecyclePolicy_ExportPolicy

## 1. Auditing storage-tiering rules before a compliance review

A workspace admin preparing for an internal compliance review needs to document exactly which lifecycle rules are active on the workspace's OneLake data, including which filters and tiering actions apply to diagnostic logs. They call this operation to retrieve the current policy as evidence.

## 2. Diagnosing unexpected data tiering behavior

An engineer notices that files in a lakehouse have moved to a cooler storage tier earlier than expected. They call this operation to fetch the workspace's current lifecycle policy and inspect the `daysAfterLastAccessTimeGreaterThan` conditions on each rule to find the one responsible.

## 3. Capturing a baseline before editing the policy

Before making changes to a workspace's tiering rules, an admin wants a safe copy of the current configuration in case the new rules need to be rolled back. They export the current policy and save its JSON so it can be re-imported later if needed.
