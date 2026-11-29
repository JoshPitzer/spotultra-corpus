---
plane: PowerBI
spotultra_id: "1"
operation_id: Groups_AssignMyWorkspaceToCapacity
capability: workspaces-folders/capacity-assignment/assign
method: POST
path: /v1.0/myorg/AssignToCapacity
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 1 — Groups_AssignMyWorkspaceToCapacity

## 1. Moving a personal workspace onto dedicated capacity

An analyst with Assign permission on a capacity wants the reports and datasets in their own My workspace to benefit from that capacity's performance, rather than staying on shared resources. Calling this operation with the capacity's ID moves their personal workspace there directly, with no workspace ID to supply.

## 2. Testing content on the same capacity as production workspaces

A developer wants to validate how a report behaves under the same capacity as the team's production workspaces before publishing it there. Assigning their own My workspace to that capacity lets them test under matching conditions.

## 3. Releasing a personal workspace from capacity

A person no longer needs their My workspace running on dedicated capacity and wants it to fall back to shared resources. Calling this same operation with an empty GUID as the capacity ID unassigns it.
