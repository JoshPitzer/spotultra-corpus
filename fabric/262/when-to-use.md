---
plane: Fabric
spotultra_id: "262"
operation_id: Staging_ListLibraries
capability: spark/staging-libraries/list-libraries
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries?beta=false
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 262 — Staging_ListLibraries

## Use this when

- You want to confirm which custom library files (.jar, .py, .whl, .tar.gz) have already been staged into a Fabric environment before publishing it.
- You want to see which external (package-manager-style) libraries and their versions are currently staged into an environment.
- You are troubleshooting a Spark job failure and need to verify a required library is actually staged in the environment it depends on.
- You are preparing to publish an environment and want a full inventory of what will be included, both custom and external libraries, in one call.
- You are building a stable, production integration and need the current release-version shape of the staged-library listing rather than the beta preview shape.
- You need to page through a large set of staged libraries in an environment using a continuation token.
