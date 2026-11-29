---
plane: Fabric
spotultra_id: "3"
operation_id: Capacities_GetCapacity
capability: capacities/capacities/get
method: GET
path: /v1/capacities/{capacityId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 3 — Capacities_GetCapacity

## 1. Confirming a capacity is ready before assigning a workspace

A workspace administrator has a specific capacity ID in hand and wants to confirm it's Active before assigning a workspace to it. This operation returns that one capacity's state directly, without needing to list and filter through every capacity available.

## 2. Displaying capacity details on a details page

An internal admin tool shows a details page for a single capacity a user has clicked into. Given the capacity ID from the URL, this operation supplies the display name, SKU, and region to render on that page.

## 3. Validating a stored capacity reference

An application has a capacity ID saved in its configuration and wants to verify it still resolves to a real, accessible capacity before using it. Calling this operation with that ID confirms the capacity exists and the caller still has permission on it.
