---
plane: Fabric
spotultra_id: "263"
operation_id: Staging_List_Libraries_(beta)
capability: spark/staging-libraries/list-libraries
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries?beta=true
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 263 — Staging_List_Libraries_(beta)

## 1. Maintaining a legacy beta integration

An existing script was built against the beta staging-libraries response shape (file-type-grouped custom libraries and a raw environment.yml string). It keeps calling this beta endpoint with `beta=true` while the team plans its migration to the stable version.

## 2. Getting custom libraries pre-grouped by file type

A developer wants the staged custom libraries already split into jar, py, wheel, and R-tar groups rather than parsing a single mixed list to sort them by extension.

## 3. Reading external libraries as a ready-to-reuse environment.yml

Someone wants the environment's external libraries back as an environment.yml-style string they can inspect or feed directly into another tool, rather than as individual name/version records.
