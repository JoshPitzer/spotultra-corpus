---
plane: Fabric
spotultra_id: "879"
operation_id: Policies_List_(beta)
capability: shares/share/list
method: GET
path: /v1/workspaces/{workspaceId}/shares/{shareId}/sharePolicies?beta=true
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 879 — Policies_List_(beta)

## 1. Extending an expiration

A producer lists the share's policies, takes the `id` of the `ShareExpiration` policy and passes it with a later date to fabric/912.

## 2. Checking for open-ended shares

A governance script lists shares with fabric/788 and calls this operation on each; shares with no `ShareExpiration` policy are reported for review, and an expiration is added with fabric/910.

## 3. Cleaning up policies

Before removing a policy with fabric/911, an engineer lists the policies to collect the `sharePolicyIds` to send.
