---
plane: PowerBI
spotultra_id: "121"
operation_id: Gateways_GetGateways
capability: gateways/gateways/list
method: GET
path: /v1.0/myorg/gateways
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 121 — Gateways_GetGateways

## 1. Picking a gateway when connecting a new dataset

A report author is setting up scheduled refresh for a dataset that pulls from an on-premises database and needs to route the connection through a gateway. Before they can configure the data source, they need to see which gateways they're allowed to use. This operation gives them that list, along with each gateway's name and type, so they can pick the right one.

## 2. Auditing gateway health across a team's infrastructure

An IT admin who manages several gateways for their organization wants a quick health check across all of them at once. Rather than checking each gateway individually, they call this operation to pull back every gateway they administer along with its current connectivity status, letting them spot any that have gone offline in a single pass.

## 3. Preparing to encrypt credentials for a gateway data source

Someone building an automated setup script needs the public key (exponent and modulus) of a target gateway so they can encrypt a data source's credentials before submitting them. Since they don't want to hardcode a gateway ID, they first call this operation to enumerate the gateways they administer and locate the right one along with its public key.
