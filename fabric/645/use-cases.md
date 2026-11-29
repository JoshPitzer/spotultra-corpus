---
plane: Fabric
spotultra_id: "645"
operation_id: Items_ListVariableLibraries
capability: variable-libraries/variable-library/list
method: GET
path: /v1/workspaces/{workspaceId}/variableLibraries
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 645 — Items_ListVariableLibraries

## 1. Finding a variable library's ID before working with it

An engineer needs to update or read a specific variable library but only knows the workspace it lives in, not its ID. They list the workspace's variable libraries, scan the returned display names, and pick out the one they need along with its ID and current active value set.

## 2. Auditing configuration libraries across a workspace

A platform administrator wants to confirm which variable libraries exist across a workspace's folder structure, including nested folders, to make sure environment configuration is centralized correctly. They call this operation with the default recursive listing and review the resulting set of libraries and their active value sets.

## 3. Scripting bulk operations over every variable library

An automation script needs to process every variable library in a workspace — for example, checking each one's active value set for consistency. It calls this operation, follows the continuation token across pages until the full set is retrieved, and then acts on each library returned.
