---
plane: PowerBI
spotultra_id: "159"
operation_id: Dataflows_SaveDataflowGenOneAsDataflowGenTwo
capability: dataflows/save-as-native-artifact/save-as-native-artifact
method: POST
path: /v1.0/myorg/groups/{groupId}/dataflows/{gen1DataflowId}/saveAsNativeArtifact
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 159 — Dataflows_SaveDataflowGenOneAsDataflowGenTwo

## Use this when

- You want to modernize an existing Gen1 dataflow into a Fabric-native Gen2 (CI/CD) artifact without losing the original.
- You're moving a dataflow into a CI/CD-managed development lifecycle and need it in Gen2 format.
- You need to migrate a Gen1 dataflow's refresh schedule along with its conversion to Gen2.
- You want the new Gen2 artifact created in a different workspace than the source Gen1 dataflow.
- You're consolidating dataflows onto Fabric-native tooling while keeping the original Gen1 dataflow available as a fallback.
- You want to give the converted artifact a custom name and description instead of the system-generated defaults.
