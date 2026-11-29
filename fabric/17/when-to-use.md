---
plane: Fabric
spotultra_id: "17"
operation_id: Connections_ListSupportedConnectionTypes
capability: connections/supported-connection-types/list
method: GET
path: /v1/connections/supportedConnectionTypes
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 17 — Connections_ListSupportedConnectionTypes

## Use this when

- You want to know which connection types Fabric supports before creating a new connection.
- You're building a form or wizard for creating a Fabric connection and need the list of valid types and their required creation parameters.
- You want to check which credential types (such as OAuth2, Basic, or Key) a given connection type accepts.
- You need to know which connection types are available through a specific on-premises data gateway rather than in the cloud.
- You're checking whether a connection type supports skipping the test-connection step before you build automation around it.
- You want the full set of creation methods for a connection type, not just the recommended ones.
