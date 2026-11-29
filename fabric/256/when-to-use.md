---
plane: Fabric
spotultra_id: "256"
operation_id: Staging_Upload_Custom_Library_(beta)
capability: spark/staging-libraries/upload-custom-library
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 256 — Staging_Upload_Custom_Library_(beta)

## Use this when

- An existing integration already built against the beta multipart/form-data upload contract needs to keep working until it is migrated.
- You want to upload an `environment.yml` file through the same call used for custom library files, a format the stable upload operation's own record does not accept.
- You are evaluating the beta upload contract itself, in a development or test setting, before adopting the stable version.
- You want to add a .jar, .py, .whl, or .tar.gz file to an environment's staging area without the library name being embedded in the request URL.
