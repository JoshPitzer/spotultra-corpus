---
plane: Fabric
spotultra_id: "251"
operation_id: Published_List_Libraries_(beta)
capability: spark/published/list-libraries
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/libraries?beta=true
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 251 — Published_List_Libraries_(beta)

## Use this when

- An existing integration was built against the beta `LibrariesPreview` response shape and still expects `customLibraries` grouped by file type plus an `environmentYml` string.
- You need the `environmentYml` feed-library text specifically, in the shape this beta contract returns it.
- You're evaluating or developing against the beta contract before deciding whether to migrate to the stable release shape.
- You want to see the published wheel, Python, jar, and R library files in an environment grouped separately by file type rather than as one flat list.
- You're paging through a large set of published libraries in an environment using the beta contract's pagination support.
