---
plane: PowerBI
spotultra_id: "58"
operation_id: Users_GetUserSubscriptionsAsAdmin
capability: user-access/user-access/list-subscriptions
method: GET
path: /v1.0/myorg/admin/users/{userId}/subscriptions
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 58 — Users_GetUserSubscriptionsAsAdmin

## Operation

GET `/v1.0/myorg/admin/users/{userId}/subscriptions` — PowerBI plane, `api.powerbi.com`.

## What it does

This is a tenant-admin operation (its path contains `/admin/`): it returns the list of email subscriptions belonging to a specified user, tenant-wide, not limited to subscriptions the calling administrator owns themselves. A subscription is a scheduled email delivery of a Power BI report or dashboard. The target user is identified by graph ID or user principal name. Microsoft documents these fields as deprecated: `subscriptionEntities[].users` in the response (returned empty through this operation and to be removed; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) or power-bi/18 (`Dashboards_GetDashboardSubscriptionsAsAdmin`) instead).

The result set can be paged through with a `continuationToken` when the user has a large number of subscriptions.

## What it returns or changes

The response is a `SubscriptionsByUserResponse` containing a `subscriptionEntities` array. Each entry describes one subscription: its `id` and `title`, the subscribed item's `artifactId`, `artifactDisplayName`, and `artifactType` (such as Report, Dashboard, or Dataset), the report page name in `subArtifactDisplayName` when applicable, whether it `isEnabled`, its delivery `frequency`, `startDate` and `endDate`, whether it includes `linkToContent` or a `previewImage`, and the `attachmentFormat`. The `users` field on each subscription is documented to come back as JSON null when retrieved through this specific admin call, and it is declared as a nullable container: when it is null its selected descendants are inactive and omitted, and no value is synthesized. A `continuationUri` and `continuationToken` are included when more results remain.

## Who can call it and at what scope

This is a tenant-admin operation: results cover the subscriptions of the specified target user anywhere in the tenant, not subscriptions scoped to the calling administrator's own account. The caller must be a Fabric administrator or authenticate using a service principal; delegated permissions are supported. The required scope is Tenant.Read.All or Tenant.ReadWrite.All.

## Limitations

This is a preview API call, per Microsoft's documentation. Maximum 200 requests per hour. The `users` field on each returned subscription comes back as an empty array through this call and is noted as scheduled for removal from the payload in an upcoming release.

## Continuation handling

SpotUltra manages continuation using the response token while retaining this operation's public origin and path. The contract directs the executor to URL-decode the token once and enclose it in single quotes before query encoding. A continuation URI on another origin is not followed. An empty page with a continuation token is not a complete empty result.
