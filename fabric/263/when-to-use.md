---
plane: Fabric
spotultra_id: "263"
operation_id: Staging_List_Libraries_(beta)
capability: spark/staging-libraries/list-libraries
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries?beta=true
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 263 — Staging_List_Libraries_(beta)

## Use this when

- An existing integration already built against the beta staging-libraries response shape needs to keep working until it is migrated.
- You want the staged custom libraries broken out by file type (jar, py, wheel, R tar) rather than as a single mixed list.
- You want the staged external libraries returned as a raw environment.yml-style string rather than as individual name/version entries.
- You are evaluating the beta contract itself, in a development or test setting, before deciding whether to adopt it or wait for the stable release.
- You need to reproduce or compare the exact beta-era response format for a Fabric environment's staged libraries.
