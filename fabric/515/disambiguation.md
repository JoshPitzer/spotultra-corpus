---
plane: Fabric
spotultra_id: "515"
operation_id: BackgroundJobs_RunOnDemandNotebook
capability: notebook/run/run
method: POST
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}/jobs/execute/instances?beta=false
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 515 — BackgroundJobs_RunOnDemandNotebook

## Commonly confused with

No sibling operations were identified for this operation. Its spec source, `tools/sources/authoring/notebook/actions/run.json`, contains only this single operation, and no other operation in the corpus shares its capability, `notebook/run/run`.

The inventory does separately define `JobScheduler_RunOnDemandItemJob` (spotultra id 370, in `tools/sources/authoring/fabric-jobs/actions/item-jobs.json`), a generic on-demand run endpoint that takes any Fabric item type and a `jobType` path segment rather than a notebook-specific path and notebook-specific execution-data body. It is conceptually adjacent but lives in a different action file, so it is not treated as a same-file sibling here and no formal comparison subsection is given for it.
