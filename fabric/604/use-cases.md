---
plane: Fabric
spotultra_id: "604"
operation_id: Items_ListSparkJobDefinitions
capability: spark/spark-job-definition/list
method: GET
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 604 — Items_ListSparkJobDefinitions

## 1. Building an inventory of spark job definitions in a workspace

A data engineering lead wants a complete list of every spark job definition that has been created in a workspace, to understand what batch Spark workloads already exist before planning new ones. This operation returns the display names, descriptions, and IDs of every spark job definition in the workspace.

## 2. Checking for a naming collision before creating a new item

Before creating a new spark job definition, a developer wants to confirm that no existing item in the workspace already uses the intended display name. Listing the workspace's spark job definitions lets the developer scan existing names first.

## 3. Paging through a large workspace to find a specific definition's ID

An automation script needs to locate the ID of a spark job definition by its display name, but the workspace has more items than fit in a single page. The script pages through this operation's results using the continuation token until it finds the matching entry.
