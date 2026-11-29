---
uid: api.powerbi.com.power-bi.widgets.widgets_getwidget
page_kind: operation
updated_at: 2026-09-01T00:00:00.0000000Z
git_commit_id: 0123456789abcdef
---

# Widgets - Get Widget

Returns the widget.

> [!NOTE]
> This API call is deprecated, use [Get Widgets](/en-us/rest/api/power-bi/widgets/get-widgets) instead.

```http
GET https://api.powerbi.com/v1.0/myorg/groups/{groupId}/widgets/{widgetId}?$expand={$expand}
```

## URI Parameters

| Name | In | Required | Type | Description |
| --- | --- | --- | --- | --- |
| groupId | path | True | string (uuid) | The workspace ID |
| widgetId | path | True | string | The widget ID |
| $expand | query |  | string | Expands |

## Request Body

| Name | Required | Type | Description |
| --- | --- | --- | --- |
| name | True | string | The name |
| notes |  | string | Notes |

## Responses

| Name | Type | Description |
| --- | --- | --- |
| 200 OK | [Widget](#widget) | OK |
| 202 Accepted | Widget[] | Accepted |
| Other Status Codes | Error | Failure |

## Definitions

| Name | Description |
| --- | --- |
| Widget | A widget |

### Widget

Object

| Name | Type | Description |
| --- | --- | --- |
| id | string | The ID with an embedded table<br>| a | b | |
| --- | --- | --- |
| name | string | The name |
