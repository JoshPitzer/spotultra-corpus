---
plane: PowerBI
spotultra_id: "122"
operation_id: Gateways_GetGateway
capability: gateways/gateways/get
method: GET
path: /v1.0/myorg/gateways/{gatewayId}
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 122 — Gateways_GetGateway

## 1. Confirming a gateway before binding a dataset to it

An administrator is about to bind a dataset to an on-premises data gateway and wants to make sure the gateway record they have on file is still accurate — the right name, type, and current connectivity status — before pointing production refreshes at it. Looking up the gateway by its ID gives them that confirmation in a single call.

## 2. Retrieving a gateway's public key to encrypt data source credentials

A gateway admin needs the gateway's public key (its exponent and modulus) so a data source's credentials can be encrypted correctly before being sent through that gateway. Fetching the gateway by ID returns the `publicKey` object needed to perform that encryption step.

## 3. Diagnosing a stalled refresh tied to a specific gateway

A dataset refresh keeps failing, and the admin already knows which gateway ID the dataset depends on. Rather than browsing a full gateway list, they retrieve that one gateway directly to check its current status and metadata annotation as part of diagnosing the failure.
