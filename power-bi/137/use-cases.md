---
plane: PowerBI
spotultra_id: "137"
operation_id: Groups_AssignToCapacity
capability: workspaces-folders/capacity-assignment/assign
method: POST
path: /v1.0/myorg/groups/{groupId}/AssignToCapacity
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 137 — Groups_AssignToCapacity

## 1. Assigning a workspace to capacity from an existing Power BI automation script

A team already automates workspace administration entirely through the Power BI REST API. When a new workspace needs to be placed on capacity, the script calls this operation with the workspace's `groupId` and the target `capacityId`, keeping the whole workflow on one API surface.

## 2. A service principal application assigning capacity on behalf of a tenant

An embedded-analytics application uses a service principal profile to manage workspace-to-capacity assignments programmatically for its customers. It calls this operation with each customer workspace's ID to place it on the correct capacity.

## 3. Unassigning a workspace from capacity via the empty-GUID convention

An administrator working entirely within the Power BI REST surface needs to remove a specific workspace's capacity assignment. Rather than switching to a different endpoint, they call this same operation with the empty GUID as `capacityId`, which the API treats as an unassign request.
