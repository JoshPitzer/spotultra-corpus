---
plane: PowerBI
spotultra_id: "277"
operation_id: Reports_BindToGateway
capability: reports/report-lineage/bind-to-gateway
method: POST
path: /v1.0/myorg/reports/{reportId}/Default.BindToGateway
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 277 — Reports_BindToGateway

## Use this when

- A paginated report in your own My workspace needs its data source routed through a specific on-premises data gateway.
- You've just registered a new gateway or gateway cluster and need to point a My-workspace paginated report's data source at it.
- You need to bind a named data source in a personal paginated report to a specific data source object already registered inside the gateway.
- You're fine letting the service pick the first matching gateway data source automatically, so you omit the specific data source ID and bind by gateway and data source name alone.
- You're re-establishing an on-premises gateway connection for a personal paginated report after a gateway change, without touching the report's server or database settings.
