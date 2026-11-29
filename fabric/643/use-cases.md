---
plane: Fabric
spotultra_id: "643"
operation_id: Items_UpdateUserDataFunctionDefinition
capability: user-data-functions/user-data-function/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 643 — Items_UpdateUserDataFunctionDefinition

## 1. Shipping a bug fix to a deployed function

A developer finds a bug in a User Data Function that's already running in a workspace and fixes it locally. Rather than deleting and recreating the item, they push the corrected code as a new definition to the existing function so downstream callers immediately start using the fixed version. This operation replaces the function's code in place without disturbing its identity or sensitivity label.

## 2. Automated deployment pipeline for function code

A team's CI/CD pipeline builds and tests a set of Python functions, then on a successful build needs to publish the updated code into the corresponding Fabric User Data Function item. The pipeline calls this operation with the freshly packaged definition parts, replacing whatever code was previously deployed, so production always reflects the latest build.

## 3. Adding new functions to an existing item

A data engineer wants to add a couple of new functions to a User Data Function item that already contains several functions, without changing its display name or description. They repackage the complete set of source files, including the new additions, and submit it as the updated definition, optionally refreshing the item's metadata from the `.platform` file in the same call.
