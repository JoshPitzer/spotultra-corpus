---
plane: Fabric
spotultra_id: "684"
operation_id: Published_ListDatasources
capability: agents/data-agent/published-list-datasources
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/datasources
host: api.fabric.microsoft.com
is_write: false
document: evidence
---
# Fabric 684 — Published_ListDatasources

## Spec source

`tools/sources/authoring/agents/actions/data-agent.json` — the operation located by `"x-spotultra-spotultra-id": "684"` on the Fabric plane.

## Fabric REST API specification

Pinned commit `6bc50a0b1502fce598bb0257fc077be07c7e2279` of
`https://github.com/microsoft/fabric-rest-api-specs`, file `dataAgent/swagger.json`, path key
`/workspaces/{workspaceId}/dataAgents/{dataAgentId}/datasources`, operation
`Published_ListDatasources`.

"Returns a list of published datasources for the specified DataAgent."

"> [!NOTE] > Data Agent configuration management is currently in Preview ([learn
more](/fabric/fundamentals/preview))."

## Observed service behavior

The spec describes the published state but not an agent that has none. On 2026-12-18 (UTC), in the
test tenant, this operation was sent to list the published datasources of a data agent just created by Fabric 184 and
never published. It answered 404 with error code `DataAgentNotPublished` and the message `The data
agent has not been published yet`. A data agent must be published (Fabric 703) before this
operation can succeed. The contract cannot express a requirement on the agent's state, so the card
states it.

## Application-owned decisions

`x-spotultra-operation` is
`published-list-datasources`: the generic prefix-strip rule would collapse this operation's slug
against its Published/Staging counterpart within `tools/sources/authoring/agents/actions/data-agent.json`, so
this exact operation keeps its Microsoft operation-ID prefix as part of the slug.

Execution identity `either`: the pinned source's own identity-support table states User `Yes`
and Service principal/Managed identities `Yes`.

## Source truth versus application policy

The method, path, operation ID, parameters, request body, and response shape above are
Microsoft's own published interface, captured verbatim from the pinned specification. The
plane/id allocation, the derived `x-spotultra-operation` slug, the execution-identity
classification, and any decision listed above are application-owned, grounded in the pinned
source and recorded here rather than left implicit.
