---
plane: Fabric
spotultra_id: "605"
operation_id: Items_CreateSparkJobDefinition
capability: spark/spark-job-definition/create
method: POST
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 605 — Items_CreateSparkJobDefinition

## Use this when

- You need to package a Spark job (main script, libraries, configuration) as a reusable item in a Fabric workspace.
- You're setting up a new batch Spark workload that should exist as its own item, ready to be run on demand or scheduled later.
- You want to create the item with its public definition (main file, libs, and platform metadata) included at creation time, rather than adding the definition afterward.
- You need to place the new spark job definition into a specific folder within the workspace rather than the workspace root.
- You want to apply a sensitivity label to the item as part of creating it.
- You're provisioning spark job definitions programmatically as part of setting up a new workspace or environment.
