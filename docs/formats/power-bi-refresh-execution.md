# Power BI refresh execution

The [CLI operation bindings](cli-operation-bindings.md) select the model, start and history contracts for each workspace. Each workspace contract owns a `refresh` declaration. Each My Workspace contract names the same role and points directly to its workspace counterpart using `from.plane` and `from.spotultra_id`. Only the settings are shared. Requests always use the selected scope’s own routes and inputs.

| Scope | Model | Start | History | Execution details |
| --- | --- | --- | --- | --- |
| Workspace | `power-bi/164` | `power-bi/184` | `power-bi/183` | `power-bi/186` |
| My Workspace | `power-bi/93` | `power-bi/111` | `power-bi/110` | `power-bi/113` |

For example, [My Workspace history](../../power-bi/110/operation-contract/operation-contract.json) refers to [workspace history](../../power-bi/183/operation-contract/operation-contract.json) through this field.

```json
{
  "refresh": {
    "role": "history",
    "from": {
      "plane": "PowerBI",
      "spotultra_id": "183"
    }
  }
}
```

The reader rejects a reference to another role, a chain of references, or a personal operation that overrides shared settings. Both scope variants must support the declared fields and request options.

## Requests and results

The `start` role owns the request settings. `request.notify` supplies the standard notification option. `request.full` supplies the full refresh type, policy flag and table member. MCP validates the supplied table names and sends this optional second request only after the first refresh succeeds.

The `model` role names the response `member` and `value` that select DirectQuery scheduling. A model reporting `isRefreshable: false` may still accept a refresh. The `start` role maps a matching service refusal through `not_refreshable.refused_status` and `not_refreshable.status`. Its `daily_refresh_limit_status` maps the daily limit response to the CLI limit error.

The `history` role owns the history fields, completion rules and correlation settings. Its `error_code_members` lists ordered paths for reading error codes from service exceptions after the shared Analysis Services detail check.

`history` names the collection, optional numeric ID, request ID, refresh type and exception, and sets the history and baseline read sizes. The start contract supplies the request ID header and the success and failure groups from its reconciliation read. Its target must be the matching execution-detail contract, whose 202 response follows the same operation with the same completion rules. `history_completion` supplies the history state field, pending states and extra failure states. A missing or unclassified status leaves the outcome uncertain.

## Choosing a history record

If a request ID was returned, only a unique match qualifies. `correlation.case_sensitive` controls string comparison. Another record with a later numeric ID cannot replace a missing request ID match.

When no request ID was returned, `without_request_id` selects `none` or `unique_newer_id`. The latter requires a pre-request history ID or an observed empty history, a history window covering the boundary and exactly one new record of an eligible type. `plain_types` and `full_types` distinguish the phases. For instance, a scheduled run beside one new API refresh cannot displace the API refresh. A single candidate is indirect evidence and cannot prove ownership if an unrelated API request is the only visible candidate.

MCP saves a selected numeric ID for later polls and interrupted runs. Missing baseline evidence, ambiguous results or an exhausted search for a known ID lead to uncertainty. MCP owns polling, concurrency control, interruption recovery and phase ordering.

## Maintenance

Maintain `x-spotultra-refresh` on each relevant operation in the pinned [model](../../tools/sources/authoring/semantic-models/actions/semantic-model.json) and [refresh](../../tools/sources/authoring/semantic-models/actions/dataset-refresh.json) specifications. The operation updater copies that annotation into `refresh`. The history response’s optional numeric ID comes from observed service responses and is declared in both history reads.

Run `node tools/cli-bindings/cli.mjs` and `node --test tools/cli-bindings/test/` to check both variants, their source annotations, history lists and recovery links. Update the installed corpus with the matching MCP reader and restart the client.
