---
plane: PowerBI
spotultra_id: "159"
operation_id: Dataflows_SaveDataflowGenOneAsDataflowGenTwo
capability: dataflows/save-as-native-artifact/save-as-native-artifact
method: POST
path: /v1.0/myorg/groups/{groupId}/dataflows/{gen1DataflowId}/saveAsNativeArtifact
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 159 — Dataflows_SaveDataflowGenOneAsDataflowGenTwo

## Operation

POST `/v1.0/myorg/groups/{groupId}/dataflows/{gen1DataflowId}/saveAsNativeArtifact` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation converts a Generation 1 dataflow into a new Fabric-native Generation 2 (CI/CD) dataflow artifact, while leaving the original Gen1 dataflow untouched. It validates the source dataflow and the caller's permissions, converts the dataflow's definition into Fabric format, updates connection strings to Fabric-compatible formats, and creates the new Gen2 artifact — optionally migrating the source dataflow's refresh schedule (copied to the new artifact in a disabled state) and preserving sensitivity labels and security settings. This is a preview API call, and the source dataflow must be Generation 1.

The migration is considered successful even when some non-critical steps fail, such as the schedule not migrating cleanly; such failures are reported back as non-fatal errors rather than aborting the whole operation.

## What it returns or changes

This is a write: it creates a brand-new Gen2 (CI/CD) dataflow artifact, either in the same workspace as the source or in an optionally specified `targetWorkspaceId`. Optional parameters: `displayName` (up to 200 characters; auto-generated with a "_copy1", "_copy2", etc. suffix from the source name if omitted), `description` (up to 4000 characters; copied from the source dataflow if omitted), and `includeSchedule` (whether to copy the source's refresh schedule into the new artifact, disabled by default when copied). The response is a `SaveAsNativeDataflowResponse` containing `artifactMetadata` — full metadata for the newly created artifact, including its object ID, display name, workspace/folder ID, provisioning state, and owner/creator/modifier details — and an `errors` array listing any non-fatal issues encountered (failed schedule copy, failed origin tracking, or failed connection updates). The conversion is done within the call: the answer is the finished Gen2 artifact, whose `provisionState` is `Active` once it exists, and the new item can be read by its `objectId` straight away.

## Who can call it and at what scope

Effects are scoped to the source dataflow and, for the new artifact, either its own workspace or the specified target workspace — not tenant-wide. The caller must have appropriate permissions on the workspace. The documentation does not state a specific required delegated scope or which identities (user, service principal, managed identity) are supported for this call.

## Limitations

This is a preview API call, meaning its behavior or availability may change. The source dataflow must be Generation 1; this operation cannot be used on a Gen2 dataflow. `displayName` is limited to 200 characters and `description` to 4000 characters. No rate limit or pagination behavior is stated.
