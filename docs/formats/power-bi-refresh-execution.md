# Power BI refresh execution

The CLI uses the root file `power-bi-refresh-execution.json` for standard and full-table refreshes. Its document name is `power-bi-refresh-execution`. The [CLI operation bindings](cli-operation-bindings.md) select the model read, refresh start and history read for each workspace.

| Scope | Model | Start | History | Execution details |
| --- | --- | --- | --- | --- |
| Workspace | `power-bi/164` | `power-bi/184` | `power-bi/183` | `power-bi/186` |
| My Workspace | `power-bi/93` | `power-bi/111` | `power-bi/110` | `power-bi/113` |

## Requests and results

`request.notify` supplies the standard notification option. `request.full` supplies the full refresh type, policy flag and table member. MCP validates the supplied table names and sends this optional second request only after the first refresh succeeds.

`not_refreshable` names the model property and value that select DirectQuery scheduling. A model with that value may still accept a refresh. Only the configured refusal status in this case produces the configured synthetic result. `daily_refresh_limit_status` maps a refresh start refusal to the CLI limit error. `error_code_members` lists ordered paths for reading error codes from the service exception after the shared Analysis Services detail check.

`history` names the collection, optional numeric ID, request ID, refresh type and exception, and sets the history and baseline read sizes. The start contract supplies the request ID header and the success and failure groups from its reconciliation read. `history_completion` supplies the history state field, pending states and extra failure states. A missing or unclassified status leaves the outcome uncertain.

## Choosing a history record

If a request ID was returned, only a unique match qualifies. `correlation.case_sensitive` controls string comparison. Another record with a later numeric ID cannot replace a missing request ID match.

When no request ID was returned, `without_request_id` selects `none` or `unique_newer_id`. The latter requires a pre-request history ID or an observed empty history, a history window covering the boundary and exactly one new record of an eligible type. `plain_types` and `full_types` distinguish the phases. For instance, a scheduled run beside one new API refresh cannot displace the API refresh. A single candidate is indirect evidence and cannot prove ownership if an unrelated API request is the only visible candidate.

MCP saves a selected numeric ID for later polls and interrupted runs. Missing baseline evidence, ambiguous results or an exhausted search for a known ID lead to uncertainty. MCP owns polling, concurrency control, interruption recovery and phase ordering.

## Maintenance

Edit this file by hand and run `node tools/cli-bindings/cli.mjs` and `node --test tools/cli-bindings/test/`. The optional numeric history ID comes from observed service responses and is declared in the pinned authoring copy for the two history reads. Update the installed corpus before using this reader and restart MCP. Older builds ignore the new file.
