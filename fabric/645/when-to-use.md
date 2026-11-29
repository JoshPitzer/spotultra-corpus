---
plane: Fabric
spotultra_id: "645"
operation_id: Items_ListVariableLibraries
capability: variable-libraries/variable-library/list
method: GET
path: /v1/workspaces/{workspaceId}/variableLibraries
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 645 — Items_ListVariableLibraries

## Use this when

- You want to see which variable libraries already exist in a workspace before creating a new one.
- You need to find the ID of a variable library by browsing what's in a workspace, since you don't have it handy.
- You're building an inventory or audit of all variable libraries across a workspace's folders.
- You want to check which value set is currently active for each variable library in a workspace.
- You're scripting a workflow that needs to iterate over every variable library in a specific folder, or in the whole workspace tree.
- You need to page through a large workspace's variable libraries to process them in batches.
