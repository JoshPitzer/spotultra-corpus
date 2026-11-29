---
plane: Fabric
spotultra_id: "646"
operation_id: Items_CreateVariableLibrary
capability: variable-libraries/variable-library/create
method: POST
path: /v1/workspaces/{workspaceId}/variableLibraries
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 646 — Items_CreateVariableLibrary

## Use this when

- You want to set up a new variable library so a workspace's pipelines and other items can reference shared, named values rather than hard-coded ones.
- You're standardizing deployment across environments and need a place to hold environment-specific values (like connection strings or thresholds) that switch by value set.
- You want the new library to already contain a starting set of variables and value sets, defined up front, rather than creating it empty and adding values later.
- You need the new library placed in a specific folder within the workspace as part of organizing your Fabric items.
- You want to apply a sensitivity label to a new variable library at the moment you create it.
- You're building out a workspace for CI/CD and need the variable library item to exist before pipelines that reference it can be configured.
