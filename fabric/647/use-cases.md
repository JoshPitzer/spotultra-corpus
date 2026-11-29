---
plane: Fabric
spotultra_id: "647"
operation_id: Items_DeleteVariableLibrary
capability: variable-libraries/variable-library/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 647 — Items_DeleteVariableLibrary

## 1. Retiring a variable library that's no longer referenced

A team consolidated several environment configurations into a single variable library and the old, smaller libraries are now redundant. They delete each obsolete variable library from the workspace, using the default soft delete so it can still be recovered for a short time if something was missed.

## 2. Permanently removing a test variable library

A developer created a variable library while experimenting with a new pipeline configuration and now wants it completely gone, with no trace left behind and no chance of accidental recovery. They delete it with `hardDelete` set to `true` so it is permanently removed.

## 3. Cleaning up a workspace during restructuring

An administrator is reorganizing a workspace and decommissioning items that belong to a discontinued project, including its variable library. They delete the variable library as part of the broader cleanup, removing it from the workspace's contents.
