---
plane: Fabric
spotultra_id: "646"
operation_id: Items_CreateVariableLibrary
capability: variable-libraries/variable-library/create
method: POST
path: /v1/workspaces/{workspaceId}/variableLibraries
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 646 — Items_CreateVariableLibrary

## 1. Setting up parameterized deployments across dev, test, and production

A team is building out a CI/CD process for their Fabric workspace and wants pipeline settings like connection strings and thresholds to differ by environment without editing pipeline definitions each time. They create a variable library in the workspace to hold these values, giving pipelines a single place to look up the right value for the active environment.

## 2. Bootstrapping a new workspace with an existing set of variables

An administrator has a known set of variables and value sets already worked out — perhaps exported from another workspace — and wants a new workspace to start with those values in place immediately. They create the variable library with a public definition attached, so the library exists fully populated on the first call rather than needing to be filled in afterward.

## 3. Organizing a growing workspace by placing a new library in its own folder

A workspace has grown to contain many items and the team keeps configuration items separate from data items using folders. When they need a new variable library, they create it with a specific `folderId` so it lands directly in the configuration folder instead of the workspace root, keeping the workspace organized from the moment the item is created.
