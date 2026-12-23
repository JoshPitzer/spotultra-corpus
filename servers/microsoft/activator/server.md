Manages the rules of one Fabric Activator (Reflex) item, set in `context`. A rule runs a KQL or ontology query on a schedule, checks a condition on its rows, and sends an email or Teams message when it matches.

Use instead: `microsoft/eventhouse` to test the KQL first; `microsoft/operations-agent-configure` for an agent that monitors data and takes actions.

## Tools

| Tool | Use it to |
|---|---|
| `list_rules` | Find rule IDs and whether each is running. |
| `create_rule` | Create a rule (it starts running at once). |
| `stop_rule` / `start_rule` | Pause or resume a rule. |
| `delete_rule` | Remove a rule. |
| `poll_for_new_events` | Follow a rule's activations. |
| `get_activations_for_rule` | Read past activations (returned only `NotFound` in tests). |

## Tool parameters

For a tool's full details, call `spotultra_search` with `{"mode":"servers","server_id":"microsoft/activator","tool":"<tool name>"}`.

- `get_activations_for_rule`: `getActivationsParams`
- `stop_rule`: `stopRuleParams`
- `start_rule`: `startRuleParams`
- `poll_for_new_events`: `pollEventsParams`
- `create_rule`: `createRuleParams`
- `list_rules`: `listRulesParams`
- `delete_rule`: `deleteRuleParams`

## Across tools

- Find the `context` IDs with `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'Reflex'"}`: `itemId` is `value[].id`, `workspaceId` its `value[].hierarchy.workspace.id`.
- Every tool's parameter object needs `artifactId` equal to `context` `itemId`; otherwise the reply is "An error occurred invoking '<tool>'."
- A rule messages real people: in tests it first ran about 3 minutes after `create_rule`, then every interval, sending on each matching run. Get the person's agreement on recipients and condition.
- No update tool: `delete_rule`, then `create_rule`. `delete_rule` leaves the rule's query source running in the item.
