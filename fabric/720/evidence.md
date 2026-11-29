---
plane: Fabric
spotultra_id: "720"
operation_id: Workspaces_GetWorkspaceEncryption
capability: workspaces-folders/workspace-encryption/get-workspace-encryption
method: GET
path: /v1/workspaces/{workspaceId}/encryption
host: api.fabric.microsoft.com
is_write: false
document: evidence
---
# Fabric 720 — Workspaces_GetWorkspaceEncryption

## Spec source

`tools/sources/authoring/workspaces-folders/actions/workspace-encryption.json` — the operation located by `"x-spotultra-spotultra-id": "720"` on the Fabric plane.

## Fabric REST API specification

Pinned commit `6bc50a0b1502fce598bb0257fc077be07c7e2279` of
`https://github.com/microsoft/fabric-rest-api-specs`, file `platform/swagger.json`, path key
`/workspaces/{workspaceId}/encryption`, operation `Workspaces_GetWorkspaceEncryption`.

"Gets the workspace Customer-Managed Key (CMK) encryption settings."

"Returns the CMK encryption settings and status for the specified workspace."

## Application-owned decisions

Execution identity `either`: the pinned source's own identity-support table states User `Yes`
and Service principal/Managed identities `Yes`.

## Source truth versus application policy

The method, path, operation ID, parameters, request body, and response shape above are
Microsoft's own published interface, captured verbatim from the pinned specification. The
plane/id allocation, the derived `x-spotultra-operation` slug, the execution-identity
classification, and any decision listed above are application-owned, grounded in the pinned
source and recorded here rather than left implicit.
