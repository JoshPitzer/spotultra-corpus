Creates a rule in the Activator item in `context`: a scheduled KQL (or ontology) query, a condition on its rows, and an email or Teams action. Change a rule by deleting it (`delete_rule`) and creating it again; there is no update tool.

The rule starts running as soon as it is created, and its action messages real people when the condition is met. Get the person's agreement on recipients and condition first. To create it without running, call `stop_rule` right after.

```json
{"mode":"call","server_id":"microsoft/activator","tool":"create_rule","arguments":{"createRuleParams":{"artifactId":"<activator id>","name":"High sales","description":"Email when a region's amount rises above 1000","source":{"runSettings":{"executionIntervalInSeconds":300},"query":{"queryString":"Sales | where Timestamp > ago(5m)"},"eventhouseItem":{"itemId":"<KQL database id>","workspaceId":"<workspace id>","itemType":"KustoDatabase"}},"model":{"stream":{"splitColumn":"Region","filters":[]},"detection":{"condition":{"conditionType":"increasesAbove","arguments":[{"name":"Column","isColumnReference":true,"value":{"type":"string","value":"Amount"}},{"name":"Value","isColumnReference":false,"value":{"type":"number","value":1000}}]},"occurrence":{"occurrenceType":"everyTime","arguments":[]}},"action":{"actionType":"email","arguments":[{"name":"To","isColumnReference":false,"value":{"type":"array","value":["<recipient email>"]}},{"name":"Subject","isColumnReference":false,"value":{"type":"string","value":"{Region} sales high"}},{"name":"Headline","isColumnReference":false,"value":{"type":"string","value":"High sales"}},{"name":"Body","isColumnReference":false,"value":{"type":"string","value":"Amount is {Amount}"}},{"name":"MessageLocale","isColumnReference":false,"value":{"type":"string","value":"en-US"}}]}}}},"context":{"workspaceId":"<workspace id>","itemId":"<activator id>"}}
```

Find the `context` IDs with `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'Reflex'"}`: `itemId` is the Activator `value[].id`, `workspaceId` its `value[].hierarchy.workspace.id`.

## Parameters

Required: `createRuleParams` with `artifactId`, `name`, `description`, `source`, `model`.

| Parameter | Use it when | Example |
|---|---|---|
| `createRuleParams` | Always. | `{"artifactId":"<activator id>","name":"High sales","description":"…","source":{…},"model":{…}}` |

## Reply → next call

| Reply shows | Do |
|---|---|
| `{"ruleId":"<id>","message":"Successfully created rule …"}` | Created and running. Seen live: first run about 3 minutes later, then each interval; a matching row fires the action every run (`everyTime`). `stop_rule` if it should not run yet. Follow it with `poll_for_new_events`. |
| `400 (Bad Request)` with a `Message` | Nothing was created; fix what `Message` names (see the parameter details). |
| `An error occurred invoking 'create_rule'.` | `artifactId` is missing or is not the `context` `itemId`. |
| Gateway `arguments_invalid` | Fix the listed `violations` (shape, required parts, interval 60–86400). |
