---
plane: Fabric
spotultra_id: "604"
operation_id: Items_ListSparkJobDefinitions
capability: spark/spark-job-definition/list
method: GET
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 604 — Items_ListSparkJobDefinitions

## Use this when

- You need to see every spark job definition that currently exists in a workspace.
- You're building an inventory or catalog of the spark job definitions a team has created, without knowing their IDs ahead of time.
- You want to check whether a spark job definition with a particular display name already exists in a workspace before creating a new one.
- You need to narrow the listing to a specific folder within a workspace, either just that folder or including its nested folders.
- You're paging through a workspace with a large number of spark job definitions and need to retrieve results in batches using a continuation token.
- You want a lightweight, read-only view of the spark job definitions in a workspace, including each one's ID, display name, description, and OneLake root path.
