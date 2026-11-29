---
plane: Fabric
spotultra_id: "17"
operation_id: Connections_ListSupportedConnectionTypes
capability: connections/supported-connection-types/list
method: GET
path: /v1/connections/supportedConnectionTypes
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 17 — Connections_ListSupportedConnectionTypes

## 1. Populating a connection-creation form

A developer is building a UI where a user picks a connection type and fills in its parameters before creating a Fabric connection. Listing the supported connection types returns each type's name along with its creation methods and the parameters each one needs, giving the form everything it needs to render.

## 2. Checking gateway-specific connection support

An administrator wants to know which connection types are available through a particular on-premises data gateway before pointing new connections at it. Listing the supported connection types with that gateway's ID returns only the types that gateway supports.

## 3. Verifying supported credential types before automating connection creation

Before scripting the creation of new connections, an engineer needs to know which credential types (such as OAuth2, ServicePrincipal, or Key) each connection type accepts. Listing the supported connection types returns each type's `supportedCredentialTypes`, confirming which authentication approach to use.
