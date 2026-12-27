---
plane: Fabric
spotultra_id: "717"
operation_id: Items_UpdatePlanDefinition
capability: plans/plans/update-plan-definition
method: POST
path: /v1/workspaces/{workspaceId}/plans/{planId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: evidence
---
# Fabric 717 — Items_UpdatePlanDefinition

## Spec source

`tools/sources/authoring/plans/actions/plans.json` — the operation located by `"x-spotultra-spotultra-id": "717"` on the Fabric plane.

## Fabric REST API specification

Pinned commit `6bc50a0b1502fce598bb0257fc077be07c7e2279` of
`https://github.com/microsoft/fabric-rest-api-specs`, file `plan/swagger.json`, path key
`/workspaces/{workspaceId}/plans/{planId}/updateDefinition`, operation
`Items_UpdatePlanDefinition`.

"Updates the definition of the specified plan."

"Updates the definition of the specified plan."

## Application-owned decisions

Execution identity `either`: the pinned source's own identity-support table states User `Yes`
and Service principal/Managed identities `Yes`.

## Source truth versus application policy

The method, path, operation ID, parameters, request body, and response shape above are
Microsoft's own published interface, captured verbatim from the pinned specification. The
plane/id allocation, the derived `x-spotultra-operation` slug, the execution-identity
classification, and any decision listed above are application-owned, grounded in the pinned
source and recorded here rather than left implicit.

## Service behaviour

On 2026-12-25 (UTC), in a development tenant:

- An update with only `definition.json` kept the other parts. An update without it was refused.
- A sheet left out was deleted, an empty list of sheets deleted all of them, and a column left out was deleted.
- Updates that named another semantic model, or none, succeeded, and the stored one was unchanged.
- An update that failed on a comment without its ID had already replaced the sheets; it was not rolled back.
