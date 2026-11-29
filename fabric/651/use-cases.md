---
plane: Fabric
spotultra_id: "651"
operation_id: Items_UpdateVariableLibraryDefinition
capability: variable-libraries/variable-library/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 651 — Items_UpdateVariableLibraryDefinition

## 1. Deploying variable library changes from source control

A platform engineer maintains a variable library's variables and value sets in a Git repository as part of a CI/CD process. Updating the definition pushes the reviewed files from the repository into the workspace, replacing the library's current content with the version under source control.

## 2. Promoting new values for the next deployment stage

A release manager has finalized a new value set for an upcoming deployment stage and needs the workspace's variable library to reflect it. Overriding the definition with the updated value sets makes the new values active for subsequent parameterized deployments.

## 3. Correcting a misconfigured variable library

An engineer discovers that a variable library's settings or variable values are wrong and need to be fixed in bulk. Submitting a corrected definition overwrites the faulty content in one call, optionally refreshing the library's metadata from an included `.platform` file at the same time.
