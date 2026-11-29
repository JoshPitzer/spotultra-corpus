---
plane: PowerBI
spotultra_id: "159"
operation_id: Dataflows_SaveDataflowGenOneAsDataflowGenTwo
capability: dataflows/save-as-native-artifact/save-as-native-artifact
method: POST
path: /v1.0/myorg/groups/{groupId}/dataflows/{gen1DataflowId}/saveAsNativeArtifact
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 159 — Dataflows_SaveDataflowGenOneAsDataflowGenTwo

## 1. Modernizing a legacy Gen1 dataflow into Fabric-native format

A team still relies on an older Gen1 dataflow and wants to move it onto Fabric's Gen2 (CI/CD) tooling without losing the original in the process. Converting it creates a new Gen2 artifact with the same logic and connections updated to Fabric-compatible formats, while the Gen1 dataflow stays exactly as it was.

## 2. Bringing a dataflow's refresh schedule along during conversion

A team converting a Gen1 dataflow doesn't want to manually rebuild its existing refresh schedule afterward. Setting `includeSchedule` to true copies the source schedule into the new Gen2 artifact, landing it there in a disabled state ready to be reviewed and turned on.

## 3. Consolidating a dataflow into a different workspace during migration

As part of a workspace reorganization, a team wants the newly created Gen2 version of a dataflow to land in a different, newly structured workspace rather than staying alongside the original Gen1 dataflow. Specifying `targetWorkspaceId` places the new native artifact directly into that target workspace.
