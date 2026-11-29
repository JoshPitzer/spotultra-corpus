---
plane: PowerBI
spotultra_id: "203"
operation_id: Reports_BindToGatewayInGroup
capability: reports/report-lineage/bind-to-gateway
method: POST
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/Default.BindToGateway
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 203 — Reports_BindToGatewayInGroup

## Use this when

- A paginated report in a group workspace needs its data source routed through a specific on-premises data gateway.
- You've just registered a new gateway or gateway cluster and need to point a group-workspace paginated report's data source at it.
- You need to bind a named data source in a paginated report to a specific data source object already registered inside the gateway.
- You're fine letting the service pick the first matching gateway data source automatically, so you omit the specific data source ID and bind by gateway and data source name alone.
- You're re-establishing an on-premises gateway connection for a group-workspace paginated report after a gateway change, without touching the report's server or database settings.
