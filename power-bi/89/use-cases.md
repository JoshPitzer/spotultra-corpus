---
plane: PowerBI
spotultra_id: "89"
operation_id: DataflowStorageAccounts_GetDataflowStorageAccounts
capability: dataflows/dataflow-storage-accounts/list
method: GET
path: /v1.0/myorg/dataflowStorageAccounts
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 89 — DataflowStorageAccounts_GetDataflowStorageAccounts

## 1. Finding a storage account ID before assigning a workspace

An administrator wants to point a workspace's dataflow storage at a specific Azure Data Lake account but only knows it by name. Listing the dataflow storage accounts returns each one's `id` alongside its `name`, giving the exact identifier needed for the assignment.

## 2. Checking which storage accounts are still available for assignment

Before onboarding new workspaces, a Fabric administrator wants to know which configured storage accounts currently accept new workspace assignments. Listing the accounts and checking each `isEnabled` flag shows which ones are open for use.

## 3. Auditing dataflow storage account access

A team lead wants to confirm exactly which dataflow storage accounts a given caller can see and use. Calling this operation returns the accounts visible to that caller, providing a clear picture of their current access.
