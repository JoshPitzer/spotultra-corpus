---
plane: PowerBI
spotultra_id: "121"
operation_id: Gateways_GetGateways
capability: gateways/gateways/list
method: GET
path: /v1.0/myorg/gateways
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 121 — Gateways_GetGateways

## Operation

GET `/v1.0/myorg/gateways` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns a list of the on-premises data gateways that the calling user administers. It is a simple, no-parameter listing call: it takes no query or path input, and it hands back every gateway where the caller holds gateway admin rights, in a single response.

Each entry in the list describes one gateway installation (or gateway cluster) — its identity, its display name, its type, and connectivity/security details. This gives a caller a quick inventory of the gateways they manage without needing to already know a specific gateway's identifier.

The operation only covers standard on-premises data gateways. Virtual network (VNet) gateways are explicitly excluded from the results, so this call cannot be used to enumerate VNet-based gateway resources.

## What it returns or changes

The response is an OData-wrapped list: an `@odata.context` string plus a `value` array of gateway objects. Each gateway object includes: `id` (the gateway's UUID — for a gateway cluster this is the primary/first gateway's ID, which also functions as the cluster ID), `name` (the gateway's display name), `type` (the gateway type), `gatewayAnnotation` (gateway metadata encoded as a JSON string), `publicKey` (an object with `exponent` and `modulus` values used for the gateway's public key), and `gatewayStatus` (the gateway's connectivity status). There are no optional parameters — the call always returns the full set of gateways the caller administers.

## Who can call it and at what scope

Results are scoped to the caller, not tenant-wide: the response includes only the gateways for which the calling user is an admin, not every gateway that exists in the tenant. The caller must hold gateway admin permissions on the gateways being listed, and the call requires the delegated scope `Dataset.ReadWrite.All` or `Dataset.Read.All`. It is documented as a user-delegated operation; the spec does not describe support for service principal or managed identity callers for this endpoint.

## Limitations

Virtual network (VNet) gateways aren't supported.
