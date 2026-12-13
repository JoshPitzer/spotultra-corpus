---
plane: Fabric
spotultra_id: "912"
operation_id: Policies_Update_(beta)
capability: shares/share/update
method: POST
path: /v1/workspaces/{workspaceId}/shares/{shareId}/sharePolicies/{sharePolicyId}/update?beta=true
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 912 — Policies_Update_(beta)

## 1. Extending before expiry

A share expires next week. The producer reads the policy ID with fabric/879 and calls this operation with that ID in the path and the body, type `ShareExpiration` and a date three months later.

## 2. Ending a share early

A partner project is cancelled. The producer moves the expiration to the end of the current day in UTC.

## 3. Too late to extend

A call fails with `ShareInTerminalState` because the share has already expired. The producer creates a new share with fabric/844 instead.
