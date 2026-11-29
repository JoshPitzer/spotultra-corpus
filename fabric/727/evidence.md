---
plane: Fabric
spotultra_id: "727"
operation_id: Workspaces_ResetWorkspaceEncryption
capability: workspaces-folders/workspace-encryption/reset-workspace-encryption
method: POST
path: /v1/workspaces/{workspaceId}/encryption/reset
host: api.fabric.microsoft.com
is_write: true
document: evidence
---
# Fabric 727 — Workspaces_ResetWorkspaceEncryption

## Spec source

`tools/sources/authoring/workspaces-folders/actions/workspace-encryption.json` — the operation located by `"x-spotultra-spotultra-id": "727"` on the Fabric plane.

## Fabric REST API specification

Pinned commit `6bc50a0b1502fce598bb0257fc077be07c7e2279` of
`https://github.com/microsoft/fabric-rest-api-specs`, file `platform/swagger.json`, path key
`/workspaces/{workspaceId}/encryption/reset`, operation `Workspaces_ResetWorkspaceEncryption`.

"Resets the workspace encryption by removing the Customer-Managed Key (CMK) encryption configuration."

"After reset, the workspace data remains encrypted using Fabric's default Microsoft-managed
keys."

## Application-owned decisions

Execution identity `either`: the pinned source's own identity-support table states User `Yes`
and Service principal/Managed identities `Yes`.

## Source truth versus application policy

The method, path, operation ID, parameters, request body, and response shape above are
Microsoft's own published interface, captured verbatim from the pinned specification. The
plane/id allocation, the derived `x-spotultra-operation` slug, the execution-identity
classification, and any decision listed above are application-owned, grounded in the pinned
source and recorded here rather than left implicit.
