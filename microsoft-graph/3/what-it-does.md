---
plane: Graph
spotultra_id: "3"
operation_id: Graph_ListServicePrincipals
capability: directory/principals/list-service-principals
method: GET
path: /v1.0/servicePrincipals
host: graph.microsoft.com
is_write: false
document: what-it-does
---

# Graph 3 — Graph_ListServicePrincipals

## Operation

GET `/v1.0/servicePrincipals` — Graph plane, `graph.microsoft.com`.

## What it does

This operation lists the service principals of the signed-in user's Microsoft Entra directory, so that an app named by its display name can be found and the service principal's object ID read. It is a read: nothing in the directory changes. Fabric and Power BI operations that take a principal only as an object ID (`principal.id`) take the `id` this list returns, not the application ID.

## What it returns or changes

Each service principal is returned with three properties: `id` (the object ID), `displayName` and `appId` (the application, or client, ID). The contract asks for these three only, through a fixed `$select`. The list is paged: a page carries `@odata.nextLink` while more service principals remain.

## Who can call it and at what scope

The call is made as the signed-in user and returns the service principals that user may read. The least privileged delegated permission is `Application.Read.All`; an administrator must consent to it.

## Limitations

A service principal has two identifiers that are easily confused: `id` is its object ID and `appId` is the application ID of the app it stands for. Display names are not unique. An equality `$filter` on `displayName` narrows the list at the service; without one every service principal is returned page by page.
