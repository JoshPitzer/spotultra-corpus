---
plane: PowerBI
spotultra_id: "137"
operation_id: Groups_AssignToCapacity
capability: workspaces-folders/capacity-assignment/assign
method: POST
path: /v1.0/myorg/groups/{groupId}/AssignToCapacity
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 137 — Groups_AssignToCapacity

## Use this when

- A specific, named workspace needs to be assigned to a capacity through existing Power BI REST tooling or automation.
- A capacity administrator is moving a named workspace onto a capacity as part of a Power-BI-specific workflow that already calls other Power BI endpoints.
- A workspace's capacity assignment needs to be requested and confirmed synchronously, without waiting on an asynchronous, in-progress response.
- A service principal profile needs to assign a specific workspace to a capacity on behalf of an application.
- An administrator needs to unassign a specific workspace from its current capacity by sending an empty GUID as the capacity ID through this same endpoint.
