---
plane: Fabric
spotultra_id: "366"
operation_id: Items_Associate_Identity_(beta)
capability: fabric-items/item/associate-identity
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/identities/default/assign?beta=true
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 366 — Items_Associate_Identity_(beta)

## 1. Moving a Lakehouse off a departing employee's identity

An admin learns that an employee who owns a critical Lakehouse is leaving the organization. Rather than waiting for the item to break, they call this operation with a service principal as the caller to associate that item's identity with the service principal instead.

## 2. Automating identity handover during onboarding

A platform team wants every new Lakehouse created by an automation pipeline to end up running under a managed identity, not the pipeline's own user context. After creation, the pipeline calls this operation to assign the managed identity as the item's associated identity.

## 3. Stabilizing an Eventstream's dependent connections

An Eventstream's connections keep breaking because its original owner's credentials change periodically. The team calls this operation to move the Eventstream onto a service principal with stable, managed credentials.
