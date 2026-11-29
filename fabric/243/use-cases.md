---
plane: Fabric
spotultra_id: "243"
operation_id: Items_ListEnvironments
capability: spark/environment/list
method: GET
path: /v1/workspaces/{workspaceId}/environments
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 243 — Items_ListEnvironments

## 1. Populating an environment picker in a workspace tool

A data engineer opens a tool that lets them attach a Spark environment to a notebook or job, and the tool needs to show every environment available in the current workspace. Listing the workspace's environments gives the picker its options, including each environment's display name and current publish state.

## 2. Auditing environment publish health across a workspace

A workspace owner wants to check whether any environments are stuck in a failed or running publish state before a scheduled job run. Listing all environments in the workspace returns each one's `publishDetails.state`, letting the owner spot problem environments without opening each one individually.

## 3. Paging through a workspace with many environments

An automation script run under a service principal needs to process every environment in a large workspace, more than fit in a single page. By repeatedly calling this operation with the returned `continuationToken`, the script retrieves the complete list of environments in batches.
