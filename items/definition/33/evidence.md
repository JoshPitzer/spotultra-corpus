# Item definition 33: reflex

## Source

- [Reflex definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/reflex-definition): the part, the entity types and their members, how entities refer to each other, and `instance` as JSON text. It shows the rows of only some templates.
- Microsoft's skills-for-fabric, `activator-cli` skill, for what the article leaves out:
  - [rule-conditions.md](https://github.com/microsoft/skills-for-fabric/blob/main/skills/activator-cli/references/authoring/rule-conditions.md): the steps and rows of `EventTrigger`, and the conditions with their arguments.
  - [action-types.md](https://github.com/microsoft/skills-for-fabric/blob/main/skills/activator-cli/references/authoring/action-types.md): the action rows, the pairs of `itemType` and `jobType`, and the parameters of a Fabric item.
  - [source-types.md](https://github.com/microsoft/skills-for-fabric/blob/main/skills/activator-cli/references/authoring/source-types.md): the entities a rule needs, and the `SourceEvent` rows.
  - [kql-source.md](https://github.com/microsoft/skills-for-fabric/blob/main/skills/activator-cli/references/authoring/kql-source.md): the members of a KQL source, and how its first and later time windows are set.
  - [real-time-hub-source.md](https://github.com/microsoft/skills-for-fabric/blob/main/skills/activator-cli/references/authoring/real-time-hub-source.md): the members of the connection, the event types and the fields of an event.
  - [eventstream-source.md](https://github.com/microsoft/skills-for-fabric/blob/main/skills/activator-cli/references/authoring/eventstream-source.md): the Eventstream destination makes the source and its Event view.
  - [authoring.md](https://github.com/microsoft/skills-for-fabric/blob/main/skills/activator-cli/references/authoring.md) and [authoring-tool-stack.md](https://github.com/microsoft/skills-for-fabric/blob/main/skills/activator-cli/references/authoring-tool-stack.md): the template version, and new GUIDs for steps.

## Service behaviour

Tested on 2026-12-24 and 2026-12-25 (UTC) in a development tenant, with creates and updates that differed in one entity, member or value, and with rules on a KQL database and on workspace events that ran a notebook, a pipeline, a dataflow and a Spark job or sent a message. The notebook wrote down the parameters it was given. Messages went only to the signed-in user. A stopped rule shows only that Fabric stored it, so results got with one say so.

### Where the service differs from Microsoft's pages, or says more

Keep these as they are when the source is read again. Change one only on a new test.

| Entry | Result |
| --- | --- |
| No `definition.format` | The article names `json`. Fabric refused it with `InvalidDefinitionFormat` on create, update and read. Without a format all three work |
| `eventhouseItem` holds `itemId` and `workspaceId` | The article gives `targetUniqueIdentifier`. Fabric refused that form, and `itemId` without `workspaceId`. It refused the eventhouse's ID as not found. Without `itemType` it stored `KustoDatabase` |
| No container | The article and the skill require a container and a `parentContainer` on every entity. A KQL rule without either was accepted and ran the notebook. Five rules on workspace events without either ran too. In the portal such a rule opened without an error, under a folder `Main`, with its condition, action and subject, and its fields looked open to editing; no edit was tried. The source stands only under Manage source, without its name. A `parentContainer` that points to no container was refused |
| No `metadata`, and no `queryParameters` when the rows have no time column | The skill requires both. A rule without them ran |
| `connection` without `scope` | The article requires it. Fabric stored `Workspace` when it was left out, and refused another value |
| `settings` is needed on a Rule | The article marks it as optional. A rule without it was refused with `UnsupportedTimeSeriesViewSettings`. An empty object was accepted, and `shouldRun` was stored as false |
| Every argument of a message is needed, and all but `messageLocale` are arrays | The skill marks `messageLocale`, `copyTo`, `bCCTo`, `optionalMessage` and `additionalInformation` as optional, and the article gives `subject` and `headline` of an email as strings. With `shouldRun` true, Fabric refused an email or a Teams rule without any one of its arguments, and `subject` of an email and `headline` of a Teams message as a string. With every argument there, some empty, both rules ran |
| `messageLocale` is an empty string | Neither source lists its values. A number was refused. An empty string, `en-us`, `en-US`, `en`, `de-DE`, `fr-fr` and `banana` were all accepted, so a wrong one is not found. A Teams message was sent with an empty string and an email with `en-us` |
| `executionIntervalInSeconds` is 60 to 86400 | Neither source gives limits. 0, 1, 59 and 86401 were refused with a message that does not name the member. 60, 60.5, the text `60` and 86400 were accepted |
| A field's value in a message has `type` `complex` | `complexReference`, which a parameter takes, was refused in a headline. With `complex`, both messages held the item's name |
| A wrong field name is accepted | A running rule with a condition on a field that the events do not have was accepted |
| With `shouldRun` false, arguments are not all checked | A stopped rule without `additionalInformation`, `parameters` or a step `id` was accepted. Rules with the same omission and `shouldRun` true were refused, naming what was missing |
| With `shouldRun` false, the source still queries | The database's query log showed a source's query every minute for 40 minutes after an update that set only `shouldRun` to false. Another source with `isStopped` true in `runSettings`, which Fabric adds as false, still queried after 29 minutes. The queries of each source ended when an update removed it |
| Without the action entity, a rule that runs a Fabric item never runs | It was accepted with `shouldRun` true. In 43 minutes, with its query completing every minute on rows that matched, the notebook did not run. A running rule whose action reference pointed to an entity that is absent was accepted too. The same kind of rule with the action ran it within 7 minutes |
| Every row of every run is a new event without a time column | A rule on such a source ran the notebook each minute, once for each row that matched |
| `eventTimeSettings` and `queryParameters` need each other | With both, the first run read from the start value to the present, past the end value, and later runs from the newest row on. With only `queryParameters`, every run read the window that was sent, so new rows never came. With `eventTimeSettings` and an empty `queryParameters`, every run read all rows |
| Rows already there do not run the rule | With both settings, two rows older than the rule were read and the rule did not run. A row added about 6 minutes after the rule was made ran it once, although later runs read it again |
| A new lakehouse raises two create events | Each rule on the name of a new lakehouse ran twice: for the lakehouse and for its SQL endpoint, which has the same name. A rule on `itemKind` equal to `Lakehouse` ran once |
| Two `EventDetectStep` mean that both conditions must hold | The skill allows more than one and does not say what they mean together. A rule with one on `itemName` and one on `itemKind` ran once for a new lakehouse of that name, and not for a new lakehouse of another name. The second condition in a `DimensionalFilterStep` was refused, because that step needs an attribute |
| `NumberBecomes` compares with the row before | Rows of two devices in turn, 20, 36, 21 and 37, with a limit of 30: the rule ran for 36 and for 37, although the second device never went below 30 |
| Fabric accepts a wrong event type | `Microsoft.Fabric.Banana` was accepted in a running rule, and another `eventGroupType` in a stopped one |

### Confirmed as the source states it

| Entry | Result |
| --- | --- |
| A KQL rule from end to end | `NumberValueCondition` on a field ran the notebook, with a text parameter and with the row's own value as a parameter |
| The time parameters | Names other than `startTime` and `endTime` were accepted. A parameter without `value` was refused |
| Workspace events | A rule on `ItemCreateSucceeded` with `OnEveryValue` ran for items created in the workspace, and `itemName` gave the item's name. A source with all six event types was accepted with the rule stopped. One without `tenantId`, `workspaceId`, `eventGroupType` or `filterSettings` was refused, the second and the last with the rule stopped |
| `instance` is JSON text | An object was refused |
| `templateVersion` 1.2.4 | Rules with it ran, and so did a rule and an Event view with 1.1. Leaving it out was refused, and so was 9.9 (`Unsupported template version`) |
| `name` in every payload | Left out on each entity type in turn, except the workspace-event source, and refused each time |
| References | A Rule view that points to an absent Event view, and an Event view that points to an absent source, were refused with `FailedToResolveEntity` |
| Rows | A row without `kind` or `arguments`, an argument without `type`, no `FieldsDefaultsStep`, `EventDetectStep` or `ActStep`, two action rows, a condition without `EventFieldSelector` and `OnEveryValue` with it were each refused. The steps in reverse order were accepted, so the entry gives no order |
| Condition arguments | `threshold` under the name `value`, or as text, was refused. All six operators of `NumberValueCondition`, the four of `NumberBecomes`, eight of `TextValueCondition` and `AnyValueChange` were accepted in running rules. An operator outside each list was refused |
| `itemType` and `jobType` | All four pairs started their item. The pipeline, the dataflow and the notebook completed. The Spark job started and failed on its script, which opened no Spark context. An unknown value of either was refused, and so was `Notebook` as `itemType`. An action without `jobType` was accepted in a running rule, and a `jobType` that does not belong to the `itemType` in a stopped one |
| Messages | Fabric's record of the rules showed two emails and two Teams messages to the signed-in user, with the subject and the headline as sent |
| An Eventstream's destination | An Activator destination made an `eventstreamSource-v1` and an Event view with `templateVersion` 1.1, without a container. An update with both as read and a rule beside them was accepted and read back whole |
| Entity types | An unknown one was refused |
| `query` | A KQL source without it was refused |
| `shouldRun` | A rule created with false did not run in the 2 hours it was kept unchanged. Changed from true to false by an update, a rule stopped within about 6 minutes |
| An update replaces everything | After an update with only a container, and after one with an empty array, nothing else was stored |

Fabric gave back what it was sent, apart from `isStopped` and `shouldApplyRuleOnUpdate`, both false, and `FunctionSet` in place of `UserDataFunctions` as `itemType`.

`ReflexEntities.json` was also accepted and used under another part name, and a create without a definition makes an empty item. The entry keeps the documented path and marks the part as required, because without it the item does nothing.

### Not tested

- That the messages arrived. Fabric shows only that it sent them, so the signed-in user has to look.
- A run of a rule beside the source an Eventstream made. It was accepted with a condition that is never true. A run needs a bounded event, which the sample data does not give.
- A parameter type other than `String`.
- The effect of `messageLocale` on a message, and an email sent with an empty one. It was accepted in a running rule.
- The conditions for each object and on an average, with their entities.

## Decisions

- The payload is described by entity type in one note, and the steps in one note with a short form for rows. Written out as members they take over half as much space again.
- The entry covers a rule on events (`EventTrigger`), which needs the fewest entities. The rows of `AttributeTrigger`, `SplitEvent` and the attribute templates are left out, and the entry says so.
- Left out because a rule works without them: the container and `parentContainer`, `scope`, `itemType` of the KQL database, `metadata`, an empty `queryParameters`, `filters`, `ingestionDelayInSeconds`, `timeZone` and `shouldApplyRuleOnUpdate`.
- The simulator source is left out. It gives only test data, and neither source lists the fields of its events.
- Left out as further choices of design: filter steps, the other conditions and operators, and user data functions, which need one more argument.
- An external Kusto cluster as the source is left out, and so are the skill's sources for Power BI and Digital Twin Builder, which the article does not list.
- The article's complete example refers to two entities that it does not contain, so it cannot be sent as it is.
- `tenantId` is the tenant of the signed-in account. No item or workspace answer in the corpus gives it; the client knows it from its sign-in. The rules on workspace events ran with that value.
- `jobType` is in the entry although Fabric accepts an action without it: both sources require it, and no run without it was seen.
- `.platform` is left out. The article marks it as not required, and no create or update needed it.
- That `json` is refused as a format is not in the entry. It belongs in the value source of the operations.
