---
plane: Fabric
spotultra_id: "726"
operation_id: Workspaces_AssignWorkspaceEncryption
capability: workspaces-folders/workspace-encryption/assign-workspace-encryption
method: POST
path: /v1/workspaces/{workspaceId}/encryption/assign
host: api.fabric.microsoft.com
is_write: true
document: evidence
---
# Fabric 726 — Workspaces_AssignWorkspaceEncryption

## Spec source

`tools/sources/authoring/workspaces-folders/actions/workspace-encryption.json` — the operation located by `"x-spotultra-spotultra-id": "726"` on the Fabric plane.

## Fabric REST API specification

Pinned commit `6bc50a0b1502fce598bb0257fc077be07c7e2279` of
`https://github.com/microsoft/fabric-rest-api-specs`, file `platform/swagger.json`, path key
`/workspaces/{workspaceId}/encryption/assign`, operation `Workspaces_AssignWorkspaceEncryption`.

"Assigns a Customer-Managed Key (CMK) to a workspace."

"Enables CMK encryption for the workspace or rotates the encryption key for the workspace."

## Application-owned decisions

Execution identity `either`: the pinned source's own identity-support table states User `Yes`
and Service principal/Managed identities `Yes`.

## Source truth versus application policy

The method, path, operation ID, parameters, request body, and response shape above are
Microsoft's own published interface, captured verbatim from the pinned specification. The
plane/id allocation, the derived `x-spotultra-operation` slug, the execution-identity
classification, and any decision listed above are application-owned, grounded in the pinned
source and recorded here rather than left implicit.
