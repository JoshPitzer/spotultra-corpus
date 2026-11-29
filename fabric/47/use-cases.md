---
plane: Fabric
spotultra_id: "47"
operation_id: Domains_GetDomain
capability: domains/domains/get
method: GET
path: /v1/domains/{domainId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 47 — Domains_GetDomain

## 1. Showing details for a selected domain

A caller has a domain ID (perhaps from a prior list call) and wants to display its name and description in a workspace settings screen.

## 2. Confirming a domain before assigning a workspace

Before assigning a workspace to a domain, a caller wants to confirm the domain's display name is correct.

## 3. Checking subdomain relationships

A caller wants to know whether a domain is a subdomain of another by reading its parent domain ID.
