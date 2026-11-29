---
plane: PowerBI
spotultra_id: "159"
operation_id: Dataflows_SaveDataflowGenOneAsDataflowGenTwo
capability: dataflows/save-as-native-artifact/save-as-native-artifact
method: POST
path: /v1.0/myorg/groups/{groupId}/dataflows/{gen1DataflowId}/saveAsNativeArtifact
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 159 — Dataflows_SaveDataflowGenOneAsDataflowGenTwo

## Spec source

`tools/sources/authoring/dataflows/actions/save-as-native-artifact.json` — the operation located by `"x-spotultra-spotultra-id": "159"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/dataflows/actions/save-as-native-artifact.json` (spec record)

"Save Dataflow Gen1 As Dataflow Gen2 (CI/CD) (Preview). Converts a Gen1 dataflow to a Fabric native artifact (Gen2 CI/CD)." (`paths["/v1.0/myorg/groups/{groupId}/dataflows/{gen1DataflowId}/saveAsNativeArtifact"]["post"].summary`, `paths["/v1.0/myorg/groups/{groupId}/dataflows/{gen1DataflowId}/saveAsNativeArtifact"]["post"].description`)
"This is a preview API call." (`paths["/v1.0/myorg/groups/{groupId}/dataflows/{gen1DataflowId}/saveAsNativeArtifact"]["post"].description`)
Key Features: "Creates a new Gen2 (CI/CD) artifact while preserving the original Gen1 dataflow" (`paths["/v1.0/myorg/groups/{groupId}/dataflows/{gen1DataflowId}/saveAsNativeArtifact"]["post"].description`); "Optionally migrates refresh schedules" (`paths["/v1.0/myorg/groups/{groupId}/dataflows/{gen1DataflowId}/saveAsNativeArtifact"]["post"].description`); "Updates connection formats to Fabric-compatible formats" (`paths["/v1.0/myorg/groups/{groupId}/dataflows/{gen1DataflowId}/saveAsNativeArtifact"]["post"].description`); "Preserves sensitivity labels and security settings" (`paths["/v1.0/myorg/groups/{groupId}/dataflows/{gen1DataflowId}/saveAsNativeArtifact"]["post"].description`); "Provides detailed error reporting for non-fatal issues" (`paths["/v1.0/myorg/groups/{groupId}/dataflows/{gen1DataflowId}/saveAsNativeArtifact"]["post"].description`); "Supports specifying a target workspace for the new artifact." (`paths["/v1.0/myorg/groups/{groupId}/dataflows/{gen1DataflowId}/saveAsNativeArtifact"]["post"].description`)
Prerequisites: "Source dataflow must be Generation 1" (`paths["/v1.0/myorg/groups/{groupId}/dataflows/{gen1DataflowId}/saveAsNativeArtifact"]["post"].description`); "User must have appropriate permissions on the workspace." (`paths["/v1.0/myorg/groups/{groupId}/dataflows/{gen1DataflowId}/saveAsNativeArtifact"]["post"].description`)
Migration Process: "1. Validates source dataflow and permissions. 2. Converts dataflow definition to Fabric format. 3. Updates connection strings for Fabric compatibility. 4. Creates new Gen2 artifact in the specified workspace. 5. Optionally migrates refresh schedule." (`paths["/v1.0/myorg/groups/{groupId}/dataflows/{gen1DataflowId}/saveAsNativeArtifact"]["post"].description`)
Error Handling: "The API returns success even if some non-critical operations fail (e.g., schedule migration). Such failures are reported in the `errors` array of the response." (`paths["/v1.0/myorg/groups/{groupId}/dataflows/{gen1DataflowId}/saveAsNativeArtifact"]["post"].description`)
`groupId` (path, required, uuid): "The workspace (group) ID of the gen1 dataflow." (`paths["/v1.0/myorg/groups/{groupId}/dataflows/{gen1DataflowId}/saveAsNativeArtifact"]["post"].parameters[0].description`) `gen1DataflowId` (path, required, uuid): "The object ID of the Gen1 dataflow to save as a native artifact." (`paths["/v1.0/myorg/groups/{groupId}/dataflows/{gen1DataflowId}/saveAsNativeArtifact"]["post"].parameters[1].description`)
Request body fields: `displayName` (optional, max 200 chars; if not provided, "the system will generate a name based on the source dataflow name with a suffix like \" (`definitions["SaveAsNativeDataflowRequest"].properties.displayName.description`)_copy1\", \"_copy2\", etc."), `description` (optional, max 4000 chars; defaults to the source dataflow's description if not provided), `includeSchedule` (boolean; "If true, attempts to copy the existing schedule to the new artifact in disabled state. If false, the new artifact will be created without a schedule" (`definitions["SaveAsNativeDataflowRequest"].properties.includeSchedule.description`)), `targetWorkspaceId` (optional uuid; defaults to the source dataflow's own workspace if not provided).

### https://learn.microsoft.com/en-us/rest/api/power-bi/dataflows/save-dataflow-gen-one-as-dataflow-gen-two

Interface: `POST https://api.powerbi.com/v1.0/myorg/groups/{groupId}/dataflows/{gen1DataflowId}/saveAsNativeArtifact`.
Responses: 200 OK returns a `SaveAsNativeDataflowResponse` with `artifactMetadata` (an `ArtifactMetadata` object describing the Gen2 (CI/CD) dataflow that the migration produced) and `errors` (an array of `SaveAsNativeDataflowErrorCode` — `FailedToCopySchedule`, `SetDataflowOriginFailed`, `ConnectionsUpdateFailed` — describing non-fatal issues that don't prevent overall success); a 400 status code is also shown in the example listing.
`ArtifactMetadata` fields include `objectId`, `artifactType`, `displayName`, `description`, `folderObjectId`, `provisionState` (an `ArtifactProvisionState` enum: InProgress, Active, Migrating, Recovering, SoftDeletedByUser, SoftDeleted, Failed, Deleting, DisabledByDeprovisioning, DeprovisioningFailed, DeletedByDeprovision, DeletedByWorkload), `lastUpdatedDate`, `createdDate`, `capacityObjectId`, `workloadPayload`, `ownerUser`, `createdByUser`, and `modifiedByUser` (each an `ArtifactMetadataUser` with `objectId`, `displayName`, `emailAddress`).
