---
plane: Fabric
spotultra_id: "44"
operation_id: Domains_ListDomains
capability: domains/domains/list
method: GET
path: /v1/domains
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 44 — Domains_ListDomains

## 1. Populating a domain picker

A caller building workspace-management tooling wants to show the domains they can see so a user can pick one when creating or moving a workspace. Calling this operation returns those domains, with pagination if the list is long.

## 2. Confirming visibility into a domain

Before referencing a domain by name in an app, a caller wants to confirm which domains they can currently see and read. This operation returns exactly that caller-scoped list.

## 3. Reconciling local metadata with Fabric

An automation script periodically checks the domains a service principal has access to, to keep a local cache of domain names and descriptions in sync with what Fabric currently reports.
