---
plane: PowerBI
spotultra_id: "58"
operation_id: Users_GetUserSubscriptionsAsAdmin
capability: user-access/user-access/list-subscriptions
method: GET
path: /v1.0/myorg/admin/users/{userId}/subscriptions
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 58 — Users_GetUserSubscriptionsAsAdmin

## Spec source

`tools/sources/authoring/user-access/actions/user-access.json` — the operation located by `"x-spotultra-spotultra-id": "58"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/user-access.json` (spec record)

Returns a list of subscriptions for the specified user. This is a preview API call. (`paths["/v1.0/myorg/admin/users/{userId}/subscriptions"]["get"].summary`)
Permissions: the user must be a Fabric administrator or authenticate using a service principal; delegated permissions are supported. (`paths["/v1.0/myorg/admin/users/{userId}/subscriptions"]["get"].description`)
Required Scope: Tenant.Read.All or Tenant.ReadWrite.All. (`paths["/v1.0/myorg/admin/users/{userId}/subscriptions"]["get"].description`)
Limitations: maximum 200 requests per hour. (`paths["/v1.0/myorg/admin/users/{userId}/subscriptions"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/users-get-user-subscriptions-as-admin

Interface: `GET https://api.powerbi.com/v1.0/myorg/admin/users/{userId}/subscriptions`, with optional query parameter `continuationToken`.
Response `SubscriptionsByUserResponse` object contains `@odata.context`, `subscriptionEntities` (array of `Subscription`), `continuationUri`, and `continuationToken`.
`Subscription` fields: `id`, `title`, `artifactId`, `artifactDisplayName`, `subArtifactDisplayName` (page name, if a report), `artifactType`, `isEnabled`, `frequency`, `startDate`, `endDate`, `linkToContent`, `previewImage`, `attachmentFormat`, `users` (array of `SubscriptionUser`; when using this Get User Subscriptions As Admin call, this returned value is an empty array/null, and the property is noted as to be removed from the payload response in an upcoming release).
