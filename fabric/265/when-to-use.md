---
plane: Fabric
spotultra_id: "265"
operation_id: Items_Publish_Environment_(beta)
capability: spark/environment/publish
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/publish?beta=true
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 265 — Items_Publish_Environment_(beta)

## Use this when

- An existing integration was built against the beta publish contract and still passes `beta=true` (or the legacy `preview` parameter).
- You need to trigger a publish of an environment's staged changes using the pre-deprecation beta response shape.
- You're testing or evaluating the beta publish behavior in a non-production environment, as the documentation recommends against production use of this contract.
- You want a synchronous `200 OK` response for a publish request without needing to handle a `202 Accepted` long-running-operation flow.
- You're maintaining legacy automation ahead of migrating it to the stable release contract before the March 31, 2027 deprecation.
