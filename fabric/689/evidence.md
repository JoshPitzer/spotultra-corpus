---
plane: Fabric
spotultra_id: "689"
operation_id: Published_GetSettings
capability: agents/data-agent/published-get-settings
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/settings
host: api.fabric.microsoft.com
is_write: false
document: evidence
---
# Fabric 689 — Published_GetSettings

## Spec source

`tools/sources/authoring/agents/actions/data-agent.json` — the operation located by `"x-spotultra-spotultra-id": "689"` on the Fabric plane.

## Fabric REST API specification

Pinned commit `6bc50a0b1502fce598bb0257fc077be07c7e2279` of
`https://github.com/microsoft/fabric-rest-api-specs`, file `dataAgent/swagger.json`, path key
`/workspaces/{workspaceId}/dataAgents/{dataAgentId}/settings`, operation
`Published_GetSettings`.

"Returns the published settings for the specified DataAgent."

"> [!NOTE] > Data Agent configuration management is currently in Preview ([learn
more](/fabric/fundamentals/preview))."

## Application-owned decisions

`x-spotultra-operation` is
`published-get-settings`: the generic prefix-strip rule would collapse this operation's slug against
its Published/Staging counterpart within `tools/sources/authoring/agents/actions/data-agent.json`, so this
exact operation keeps its Microsoft operation-ID prefix as part of the slug.

Execution identity `either`: the pinned source's own identity-support table states User `Yes`
and Service principal/Managed identities `Yes`.

## Source truth versus application policy

The method, path, operation ID, parameters, request body, and response shape above are
Microsoft's own published interface, captured verbatim from the pinned specification. The
plane/id allocation, the derived `x-spotultra-operation` slug, the execution-identity
classification, and any decision listed above are application-owned, grounded in the pinned
source and recorded here rather than left implicit.
