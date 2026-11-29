---
plane: Fabric
spotultra_id: "428"
operation_id: ManagedPrivateEndpoints_ListWorkspaceManagedPrivateEndpoints
capability: fabric-networking/managed-private-endpoints/list
method: GET
path: /v1/workspaces/{workspaceId}/managedPrivateEndpoints
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 428 — ManagedPrivateEndpoints_ListWorkspaceManagedPrivateEndpoints

## 1. Auditing a workspace's private network connections

A Fabric administrator wants to review every private connection a sensitive workspace has to external data sources as part of a security review. Listing the workspace's managed private endpoints shows each one's target resource, sub-resource type, and current approval status in one call.

## 2. Checking before adding a new private connection

A workspace owner is about to set up a private connection to a new SQL Server instance and wants to avoid creating a duplicate endpoint if one already exists for that resource. Listing the workspace's existing managed private endpoints reveals whether a matching endpoint is already present.

## 3. Diagnosing a stuck private connection

Data ingestion into a workspace over a private link isn't working, and someone investigating wants to see whether the relevant managed private endpoint is still Pending, Failed, or otherwise not yet Approved. Listing the workspace's managed private endpoints surfaces each endpoint's provisioning state and connection status for review.
