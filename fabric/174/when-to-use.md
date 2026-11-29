---
plane: Fabric
spotultra_id: "174"
operation_id: Items_UpdateCopyJobDefinition
capability: data-factory/copy-job/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 174 — Items_UpdateCopyJobDefinition

## Use this when

- You've built or edited a CopyJob's activities and configuration outside Fabric and need to push that full definition into the existing item.
- You want to replace a CopyJob's entire definition in one call rather than editing individual settings piecemeal.
- You're promoting a CopyJob definition from one environment to another (for example, dev to test) and need to overwrite the target item's definition with the source definition.
- You need the CopyJob's item metadata (from its `.platform` file) applied at the same time you replace the definition, using the `updateMetadata` option.
- You're restoring a CopyJob's definition from a saved backup after an unwanted change.
- You need to update the definition while explicitly preserving the CopyJob's existing sensitivity label.
- You're scripting a deployment pipeline that regenerates and republishes a CopyJob's full definition on each release.
