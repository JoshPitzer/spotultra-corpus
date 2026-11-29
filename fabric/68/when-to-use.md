---
plane: Fabric
spotultra_id: "68"
operation_id: Gateways_ListGateways
capability: gateways/gateways/list
method: GET
path: /v1/gateways
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 68 — Gateways_ListGateways

## Use this when

- You want to see every gateway you have permission to use, across on-premises, on-premises personal mode, and virtual network types, in one place.
- You need the object ID of a gateway before you can look up its details, restart it, check its status, or update its settings.
- You're building an inventory or dashboard of the gateways available to you and want a single call that covers all gateway types rather than querying each type separately.
- You want to confirm whether a particular gateway you expect to have access to actually shows up in the set you're permitted to use.
- You need to page through a large set of gateways using a continuation token to make sure you've retrieved the complete list.
- You want to distinguish which of your gateways are on-premises versus virtual network gateways by inspecting the type of each entry returned.
- You're auditing which gateways are currently associated with your account's permissions before granting or changing access elsewhere.
