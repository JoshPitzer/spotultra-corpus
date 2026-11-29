---
plane: Fabric
spotultra_id: "174"
operation_id: Items_UpdateCopyJobDefinition
capability: data-factory/copy-job/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 174 — Items_UpdateCopyJobDefinition

## 1. Publishing an edited copy job definition

An engineer edits a CopyJob's activities and job mode configuration in a local tool, then submits the full updated definition to this operation so the change is applied to the existing item in the workspace, replacing what was there before.

## 2. Promoting a copy job definition between environments

A team maintains the same CopyJob logic across a dev and a test workspace. After validating changes in dev, they retrieve the definition and submit it to this operation against the test workspace's CopyJob so the test item's definition matches what was validated, including the item's `.platform` metadata when `updateMetadata` is set.

## 3. Restoring a copy job definition from backup

After an unwanted change is discovered in a CopyJob, an administrator submits a previously saved definition back to this operation to restore the CopyJob to its earlier configuration without deleting and recreating the item.
