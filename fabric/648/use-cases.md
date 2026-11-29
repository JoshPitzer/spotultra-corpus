---
plane: Fabric
spotultra_id: "648"
operation_id: Items_GetVariableLibrary
capability: variable-libraries/variable-library/get
method: GET
path: /v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 648 — Items_GetVariableLibrary

## 1. Checking which value set is currently active

A workspace administrator is preparing to promote a solution through a deployment pipeline and wants to confirm that a specific variable library's active value set matches the target stage before proceeding. Retrieving the library by its workspace ID and variable library ID returns its current `activeValueSetName`, so the administrator can verify the setting without opening the item in the Fabric portal.

## 2. Verifying a variable library's name and description before reuse

A developer is scripting a deployment step that references a variable library by ID and wants to confirm it is the right item — matching a known display name and description — before wiring it into the pipeline. Getting the library by ID returns its `displayName` and `description` for that confirmation.

## 3. Auditing a variable library's metadata

A governance process is cataloging Fabric items and needs the current details of a known variable library, including its folder placement, applied tags, and sensitivity label. Retrieving the library by ID returns this item-level metadata in one call, without touching the variables or value sets inside it.
