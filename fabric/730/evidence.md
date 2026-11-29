---
plane: Fabric
spotultra_id: "730"
operation_id: Workspaces_SetInboundExternalDataSharesPolicy
capability: fabric-networking/communication-policy/set-inbound-external-data-shares-policy
method: PUT
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/externalDataShares
host: api.fabric.microsoft.com
is_write: true
document: evidence
---
# Fabric 730 — Workspaces_SetInboundExternalDataSharesPolicy

## Spec source

`tools/sources/authoring/fabric-networking/actions/communication-policy.json` — the operation located by `"x-spotultra-spotultra-id": "730"` on the Fabric plane.

## Fabric REST API specification

Pinned commit `6bc50a0b1502fce598bb0257fc077be07c7e2279` of
`https://github.com/microsoft/fabric-rest-api-specs`, file `platform/swagger.json`, path key
`/workspaces/{workspaceId}/networking/communicationPolicy/inbound/externalDataShares`, operation
`Workspaces_SetInboundExternalDataSharesPolicy`.

"Sets the inbound External Data Shares bypass policy for a workspace. This API enables workspace administrators to allow or deny External Data Shares traffic to bypass inbound networking restrictions. This feature is currently in preview."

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

## Upstream change

The spec copy was brought to `platform/swagger.json` paths["/workspaces/{workspaceId}/networking/communicationPolicy/inbound/externalDataShares"].put in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

The contract did not change; only the spec text did.
