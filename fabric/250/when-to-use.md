---
plane: Fabric
spotultra_id: "250"
operation_id: Published_ListLibraries
capability: spark/published/list-libraries
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/libraries?beta=false
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 250 — Published_ListLibraries

## Use this when

- You want to see exactly which custom or external libraries are live in a Spark environment right now.
- You need to confirm that a library you published earlier actually made it into the environment's active, published state.
- You're auditing an environment's dependency footprint before pointing a notebook or job at it.
- You want to compare the published library set across two environments to spot drift.
- You're building a report or dashboard that lists the packages available to Spark workloads in a given environment.
- You need to page through a long list of published libraries in an environment that has many of them.
- You want to check for a specific `.whl`, `.jar`, `.py`, `.tar.gz`, or external feed library before running a job that depends on it.
