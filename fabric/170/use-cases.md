---
plane: Fabric
spotultra_id: "170"
operation_id: Items_GetCopyJob
capability: data-factory/copy-job/get
method: GET
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 170 — Items_GetCopyJob

## 1. Confirming metadata before making a change

Before renaming or modifying a copy job, a workspace administrator first looks up its current display name, description, and folder so they know exactly what they're about to change and don't overwrite something unintentionally.

## 2. Auditing sensitivity labels and tags

A governance team is reviewing which copy jobs handle sensitive data. They look up an individual copy job by its ID to see its applied sensitivity label and tags as part of a compliance check.

## 3. Verifying an item before an automated step

An automation script is about to run further operations against a copy job and first fetches its properties to confirm the item still exists in the expected workspace and to read its default identity before proceeding.
