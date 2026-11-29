---
plane: Graph
spotultra_id: "3"
operation_id: Graph_ListServicePrincipals
capability: directory/principals/list-service-principals
method: GET
path: /v1.0/servicePrincipals
host: graph.microsoft.com
is_write: false
document: when-to-use
---

# Graph 3 — Graph_ListServicePrincipals

## Use this when

- Someone names an app or a service principal and an operation needs its Microsoft Entra object ID, such as a workspace role for an automation identity.
- Only the application (client) ID or the display name of an app is known and its service principal's object ID is needed.
- You want to see whether a display name is carried by more than one service principal before granting it access.
