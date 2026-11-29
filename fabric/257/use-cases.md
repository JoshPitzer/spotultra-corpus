---
plane: Fabric
spotultra_id: "257"
operation_id: Staging_ExportExternalLibraries
capability: spark/staging-libraries/export-external-libraries
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/exportExternalLibraries
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 257 — Staging_ExportExternalLibraries

## 1. Backing up an environment's external dependencies

Before making changes to an environment, an engineer exports its external libraries to a YML file so the current dependency set can be restored later if needed.

## 2. Copying external libraries to another environment

A team wants a second environment to depend on the same external packages as an existing one. Exporting the source environment's external libraries produces a YML file that can be used to import the same set elsewhere.

## 3. Reviewing external package versions outside the UI

A developer wants to inspect exactly which external libraries and versions an environment currently uses, in a plain-text format they can diff or archive alongside other project files.
