---
plane: Fabric
spotultra_id: "728"
operation_id: Git_CreateWorkspaceRelation
capability: deployment-lifecycle/git-workspace-relations/create-workspace-relation
method: POST
path: /v1/workspaces/{workspaceId}/git/workspaceRelations
host: api.fabric.microsoft.com
is_write: true
document: evidence
---
# Fabric 728 — Git_CreateWorkspaceRelation

## Spec source

`tools/sources/authoring/deployment-lifecycle/actions/git-workspace-relations.json` — the operation located by `"x-spotultra-spotultra-id": "728"` on the Fabric plane.

## Fabric REST API specification

Pinned commit `6bc50a0b1502fce598bb0257fc077be07c7e2279` of
`https://github.com/microsoft/fabric-rest-api-specs`, file `platform/swagger.json`, path key
`/workspaces/{workspaceId}/git/workspaceRelations`, operation `Git_CreateWorkspaceRelation`.

"Creates a workspace relation between the specified workspace and a related workspace."

"> [!NOTE] > This API is part of a Preview release and is provided for evaluation and
development purposes only. It may change based on feedback and is not recommended for production
use."

## Application-owned decisions

Execution identity `either`: the pinned source's own identity-support table states User `Yes`
and Service principal/Managed identities `Yes`.

## Source truth versus application policy

The method, path, operation ID, parameters, request body, and response shape above are
Microsoft's own published interface, captured verbatim from the pinned specification. The
plane/id allocation, the derived `x-spotultra-operation` slug, the execution-identity
classification, and any decision listed above are application-owned, grounded in the pinned
source and recorded here rather than left implicit.
