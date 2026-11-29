---
plane: Fabric
spotultra_id: "498"
operation_id: Workspaces_GetInboundAzureResourceRules
capability: fabric-networking/communication-policy/get
method: GET
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/azureResources
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 498 — Workspaces_GetInboundAzureResourceRules

## 1. Verifying an Azure SQL Server can still reach a workspace

A data engineer needs to confirm that a specific Azure SQL Server is on the workspace's inbound Azure resource allow list after a workspace's inbound access was locked down. Calling this operation returns the full rule list, letting the engineer check the resource's ARM ID against the entries.

## 2. Auditing which Azure resources a workspace trusts inbound

A security reviewer compiling a report on a workspace's inbound trust boundary calls this operation to see every Azure resource instance — storage accounts, SQL servers, and similar resources — currently allowed to reach the workspace.

## 3. Preparing to update the inbound Azure resource allow list

Before adding a new trusted Azure resource or removing an outdated one, an administrator first reads the current list of inbound Azure resource rules with this operation, since the corresponding write operation replaces the entire list.
