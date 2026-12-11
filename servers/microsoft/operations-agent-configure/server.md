Configures one Fabric Operations Agent, set in `context`: its instructions, its data source (one KQL database or ontology), its actions, its playbook (rules generated from instructions and data), and starting or stopping it.

Use instead: `microsoft/operations-agent-query` to read the agent's state, rules and runs; `microsoft/activator` for a single alert rule.

## Steps

1. `set_agent_instructions`: what to watch and when to act.
2. `add_or_update_eventhouse_knowledge_source` or `add_or_update_fabric_ontology_knowledge_source`: the one data source (`remove_knowledge_source` first to switch).
3. `add_or_update_agent_action` (and `remove_agent_action`): optional actions.
4. `generate_playbook`, then `get_generate_playbook_status` until `Completed`; review with `get_playbook_summary`, `get_playbook_rules`, `get_rule_details`.
5. `start_agent`; `stop_agent` to pause.

`get_agent_instructions`, `get_agent_knowledge_sources` and `get_agent_actions` read the current settings.

## Across tools

- Find the `context` IDs with `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'OperationsAgent'"}`: `itemId` is `value[].id`, `workspaceId` its `value[].hierarchy.workspace.id`.
- Writes are saved at once; a started agent can run actions that message people: get the person's agreement.
- In tests no playbook generation completed (trial: `Failed` with `MlWorkloadClientException`; F2: `InProgress` for over 30 minutes) and `add_or_update_agent_action` returned HTTP 500; `start_agent` fails without a playbook.
- An unknown playbook or rule ID returns `-32000` internal error, not a not-found message.
