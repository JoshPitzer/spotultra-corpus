---
plane: Fabric
spotultra_id: "469"
operation_id: Items_ListMLExperiments
capability: ml/ml-experiment/list
method: GET
path: /v1/workspaces/{workspaceId}/mlExperiments
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 469 — Items_ListMLExperiments

## Use this when

- You want to see every ML Experiment item that currently exists in a Fabric workspace.
- You need to find an experiment's item ID or MLflow experiment ID before working with it further, and you don't already have it.
- You're auditing a workspace to check how many ML experiments have been created and by what display names.
- You want to list only the experiments directly inside one folder, or restrict the listing to a specific folder tree, rather than the whole workspace.
- You're building a picker or catalog view that shows a user the ML experiments available in a workspace.
- You need to page through a workspace with a large number of ML experiments to build a complete inventory.
