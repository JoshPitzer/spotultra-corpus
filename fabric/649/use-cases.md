---
plane: Fabric
spotultra_id: "649"
operation_id: Items_UpdateVariableLibrary
capability: variable-libraries/variable-library/update
method: PATCH
path: /v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 649 — Items_UpdateVariableLibrary

## 1. Switching the active value set for a deployment stage

A team promotes a solution through a deployment pipeline and keeps a different active value set in the variable library for each stage. When the solution moves to the next stage, updating the variable library and setting `properties.activeValueSetName` to the value set for that stage switches which variable values are in effect, without touching the variables or value sets themselves.

## 2. Renaming a variable library for clarity

An administrator finds that a variable library's display name no longer reflects what it is used for, now that the workspace has grown. Updating the variable library with a new `displayName` renames the item in place, without disturbing its variables, value sets, or active selection.

## 3. Recording an updated purpose in the description

A developer changes what a variable library is used for and wants the library's description to say so, so teammates who open it understand its current role. Updating the variable library's `description` field records that explanation directly on the item.
