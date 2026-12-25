# Item definition 30: operations-agent

## Source

- [Operations Agent definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/operations-agent-definition): the part, its path, and the members of `Configurations.json`.

## Service behaviour

Tested on 2026-12-23 and 2026-12-24 (UTC) in a development tenant, with creates and updates of agents that were never started, differing in one setting. Each result is what Fabric answered, what a read of the definition returned, or what Microsoft's operations agent MCP servers showed for the agent. Most refusals gave only `UnknownError`, without naming the cause.

### Where the service differs from Microsoft's pages, or says more

Keep these as they are when the source is read again. Change one only on a new test.

| Entry | Result |
| --- | --- |
| `playbook` is not in the entry | The source marks it as required and says to send `{}`. With a data source, Fabric refused `{}` with `InvalidInput`, because the playbook has no rules, on create and on update. An object with an unknown member was refused the same way. Without `playbook`, the same definitions were accepted |
| `dataSources` holds at most one entry | The source shows several. Fabric refused two with `InvalidInput`, which says only one is supported |
| A data source is keyed by its `id` | The source lets the client choose the key. Fabric found the item by `id` but kept the key in its place: under the key `telemetry` the agent showed `telemetry` as its database, and a read returned a zero `id`. Sending that read back was refused with `EntityNotFound`. Under another GUID, a read returned that GUID as the `id` |
| An action is keyed by a GUID and has no `id` in the entry | The source requires `id` and lets the client choose the key. Fabric used the key as the action's ID and dropped the `id` sent. Without `id` the stored action was the same. A key that is not a GUID was accepted and read back as a zero GUID; with two such keys, reading the definition failed with `InternalError` |
| `itemType` is `SynapseNotebook`, `Pipeline`, `SparkJobDefinition`, `CopyJob` or `DataflowFabric` | The source gives `Notebook` and `DataPipeline`. Fabric refused both and accepted `SynapseNotebook` and `Pipeline` for the same items. It accepted `DataflowFabric` and refused `Dataflow` for the same dataflow. It refused `UserDataFunction` and `FunctionSet` for a user data function, `DataBuildToolJob`, `Lakehouse`, `SemanticModel` and `Dataset` for items of those types, and an invented type. The type is not compared with the item: `SynapseNotebook` was accepted for a pipeline |
| `subItemId` is required | The source marks it as optional. A connection without it was refused. An empty string, a GUID and other text were accepted |
| `jobType` is not checked | `RunNotebook`, `SparkJob` and an invented value were all accepted for a notebook |
| The variable reference starts with `/**/` | The source puts a workspace name there. Fabric resolved `**`, for a library in the agent's own workspace, in two workspaces. It could not resolve the name or the ID of the agent's own workspace, nor of another workspace whose library had the variable. The variable was an item reference, sent under a key that was no ID, and the agent showed the right database |
| `shouldRun` can be left out | The source marks it as required. A create without it stored `false`. An update of a stopped agent without it was accepted, and the agent stayed stopped |
| `messageDestination` is not returned by a read | Both kinds were accepted, but neither a read of the definition nor the agent's summary showed them. Whether Fabric kept them is not known |
| `identity` left out of an update stays | The stored `sponsor` stayed, also when `identity` was sent empty |
| `configuration` left out of an update stays | The instructions, data source and action were unchanged |

### Confirmed as the source states it

| Entry | Result |
| --- | --- |
| `Configurations.json` is required | Another path, and an empty list of parts, were refused with `InvalidInput`. A create with no definition at all made an empty agent |
| `configuration` is required | A create without it was accepted, but the agent had no instructions, data source or action |
| `instructions`, `dataSources` and `actions` are required | Leaving out any one was refused. Leaving out `actions` was also refused on an update |
| Empty `dataSources` and `actions` | Accepted when `playbook` was left out. On an update they removed the stored entries |
| `type` | `KustoDatabase` and `Ontology` were accepted, and another value was refused. Left out, it was stored as `KustoDatabase` |
| Data source `id` | It is the ID of the KQL database or ontology. Leaving it out, or giving an ID that does not exist, was refused with `EntityNotFound`. The eventhouse's ID failed with `InternalError`, and text that is not a GUID was refused |
| `workspaceId` | Without it the create was accepted and a zero ID was stored |
| `kind` of an action | Both values were accepted, and another was refused. Left out, a job action was stored as `PowerAutomateAction` and lost its connection |
| `connection` | `FabricJobAction` without it was refused, and so was a connection without `jobArtifactId`, `jobWorkspaceId`, `itemType` or `jobType`, or with an item that does not exist. On a `PowerAutomateAction` it was accepted and dropped |
| `parameters` | It can be left out, and so can a parameter's `description`. A parameter without `name` was refused. A `value` was accepted and dropped |
| `kind` of `messageDestination` | Leaving it out, or another value, was refused |
| `messageDestination` and `identity` can be left out | Accepted |
| An update replaces `instructions`, `dataSources` and `actions` | Changed instructions were stored, and empty objects removed what was there |

### Not tested

The agent was never started and no playbook was generated: both need the approval of the workspace's owner. Only a running agent, with a playbook, could show:

- that `shouldRun` set to `true` starts it, and whether that needs a playbook;
- whether an update without `shouldRun` stops a running agent;
- which `jobType` runs a notebook or a pipeline, what a `subItemId` selects, and that the job gets its parameters;
- that a `PowerAutomateAction` reaches a flow. No setting names the flow, and the stored action showed empty places for one. It needs a Power Automate flow and its connection;
- that a message reaches a `Recipient` or a `TeamsChannel`, and which form of `teamId` works: a GUID and a thread ID were both accepted. It needs a person who agreed to be messaged, or a Teams channel.

Also not tested:

- What a generated playbook looks like in a read, and whether an update without `playbook` keeps it. It needs a generated playbook, so the same approval.
- What `sponsor` must be. Any text was accepted.

## Decisions

- `.platform` is left out. The source does not mention it, and no create or update needed it.
- `$schema` is left out. Fabric adds it, and accepted definitions without it.
- `displayName` and `description` of an action stay required, as the source states. Fabric accepted an action without either and stored it without.
- `type`, `workspaceId`, and the `kind` of an action stay required, because leaving them out stored a default or a zero ID.
- `recipient`, `teamId` and `channelId` stay required for their `kind`, as the source states. Fabric accepted a destination without them and without a valid UPN.
- The deprecated `goals` and `recipient` of `configuration` are left out. Fabric accepted both, and a read returned neither. An unknown member was also accepted.
- `itemType` has the accepted values in a note and no `values`, because not every item type was tried.
- `identity`, with its `sponsor`, is left out. It is optional, any text was accepted, its meaning is not known, and leaving it out of an update keeps the stored one.
- `format` is left out of the entry. It is an input of the operations, and no part is limited to one of several formats. On 2026-12-25 (UTC) `OperationsAgentV1` was accepted, on a create and on an update.
- `configuration` is marked `required_on` create: an update keeps the stored one when it is left out. The value of `shouldRun` left out stands under `on_create`, because an update without it did not start a stopped agent.
