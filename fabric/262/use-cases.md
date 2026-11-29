---
plane: Fabric
spotultra_id: "262"
operation_id: Staging_ListLibraries
capability: spark/staging-libraries/list-libraries
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries?beta=false
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 262 — Staging_ListLibraries

## 1. Pre-publish library review

Before publishing a Fabric environment, an engineer wants a complete list of what will ship with it. Listing the staged libraries shows every custom file (.jar, .py, .whl, .tar.gz) and every external library already added, so nothing unexpected is published.

## 2. Diagnosing a missing-dependency Spark failure

A Spark job in a notebook fails because it can't find a package it expects to be available. Listing the environment's staged libraries confirms whether the expected custom or external library was actually staged, or whether it was never added or was removed.

## 3. Auditing environment contents before a change

A workspace administrator is about to modify an environment's library set and wants a baseline first. Listing the staged libraries captures the exact current inventory — custom file names and external library names with versions — before any upload, delete, or import changes it.
