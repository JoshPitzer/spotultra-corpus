---
plane: PowerBI
spotultra_id: "1"
operation_id: Groups_AssignMyWorkspaceToCapacity
capability: workspaces-folders/capacity-assignment/assign
method: POST
path: /v1.0/myorg/AssignToCapacity
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 1 — Groups_AssignMyWorkspaceToCapacity

## Use this when

- The caller's own personal "My workspace" needs to be moved onto a capacity, without needing to know or supply any workspace ID.
- An individual with Assign permission on a capacity wants their personal workspace's reports and datasets to get that capacity's compute resources.
- A person testing or demoing content in their personal workspace wants it running on the same capacity as their team's shared workspaces.
- The caller wants to remove their own My workspace's capacity assignment by sending an empty GUID as the capacity ID through this same endpoint.
