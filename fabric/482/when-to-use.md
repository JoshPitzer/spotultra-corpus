---
plane: Fabric
spotultra_id: "482"
operation_id: Endpoint_ListMLModelEndpointVersions
capability: ml/endpoint-versions/list
method: GET
path: /v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 482 — Endpoint_ListMLModelEndpointVersions

## Use this when

- You want a full inventory of every version of a machine learning model that has an endpoint, along with each one's current status, in a single call.
- You need to check which versions of a model are currently active and serving predictions versus deactivated or failed, before deciding what to activate or clean up.
- You're auditing a model's endpoint history and want to see the input and output signatures recorded for each version.
- You want to find which versions failed activation and see their failure details, without knowing the version names in advance.
- You're building a dashboard or report that shows the endpoint scaling configuration (always-on versus scale-to-zero) across all versions of a model.
- You need to page through a large set of endpoint versions for a model that has accumulated many versions over time.
