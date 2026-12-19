# CLI operation bindings

[`cli/exchange/operations.yaml`](../../cli/exchange/operations.yaml) maps 34 CLI roles to 45 live API operations. Each role names its `workspace` operation by plane and ID. Eleven also name a `personal` operation for My Workspace.

```yaml
read_model:
  workspace: power-bi/164
  personal: power-bi/93
  slots:
    workspace: path:groupId
    item: path:datasetId
```

The workspace call supplies both `groupId` and `datasetId`. The personal call uses the same mapping without the `workspace` input. A role with no inputs omits `slots`. Each slot maps one CLI input to a request address. A binary upload uses `body:$root`. Shortcut creation uses the required `body:target` wrapper to expand nested fields.

The [operation contract](operation-contract.md) supplies the API name, path and request definition. Keep these out of the exchange file. Use plain YAML block mappings with two spaces per level. Put `workspace` first, then `personal` if applicable, then `slots`. Use each key once. The readers accept this limited format and reject aliases, tags and flow mappings.

## Request and response mappings

| Source | What it supplies |
| --- | --- |
| [Workspace read](../../fabric/113/operation-contract/operation-contract.json) | The personal workspace discriminator, checked against the workspace type enum. |
| [Schedule settings](../../cli/exchange/schedules.json) | Standard refresh and DirectQuery role pairs, time, days, enabled flag and notification defaults. The eight bound contracts supply input and response fields and validate weekdays and notification choices. |
| [Deployment settings](../../cli/exchange/deployment.json) | Create and update roles by item kind, item identity and failure-message selection. The CLI checks the five supported kinds against nine deployment operations. |
| [Model queries](../../cli/model/queries.json) | Four model introspection queries and the null-handling default. Both ExecuteQueries variants must expose compatible inputs and result structures. MCP checks each template against its approved digest. |
| [Response projections](../../cli/exchange/responses.json) | The three capacity attributes exposed by the CLI. Nine list bindings use their own value-source records and contract fields for collection selection. |
| [Shortcut creation](../../fabric/378/operation-contract/operation-contract.json) | The CLI conflict policy must belong to the declared query enum. The linked [shortcut read](../../fabric/381/operation-contract/operation-contract.json) uses the same workspace and item scope. |
| [Microsoft service errors](../../servers/microsoft/service-errors.json) | Service-specific error fields, request ID headers and Analysis Services details. MCP requires this file and verifies its digest before opening the catalog. A missing file or digest mismatch stops loading with `service_errors_invalid`. |

Maintain `x-spotultra-workspace` and `x-spotultra-shortcut` in their respective pinned authoring operations. The operation updater projects them into the two contracts.

## Missing-item diagnostics

A GET can declare `diagnostics.item_not_found` in its own operation contract. Maintain it as `x-spotultra-diagnostics` on the matching pinned source operation. The updater copies that annotation into the contract. The CLI reports `item_not_found` only for a definite failure on the declaring operation when both the HTTP status and the case-sensitive service code match.

| Operation | HTTP status | Service code |
| --- | --- | --- |
| Power BI 164, 201 and 275 | 404 | `PowerBIEntityNotFound` |
| Power BI 93, 101, 102, 108, 110 and 113 | 404 | `ItemNotFound` |
| Power BI 174, 175, 181, 183 and 186 | 404 | `ItemNotFound` |
| Fabric 367 and 368 | 404 | `ItemNotFound` |
| Fabric 353 and 381 | 404 | `ItemNotFound` or `EntityNotFound` |

My Workspace and workspace operations have separate diagnostic declarations. The [personal model read](../../power-bi/93/operation-contract/operation-contract.json) reports `ItemNotFound`, while the [workspace model read](../../power-bi/164/operation-contract/operation-contract.json) reports `PowerBIEntityNotFound`. An interrupted personal model deletion remains uncertain when the read returns a missing-item diagnostic.

For example, the [report read](../../power-bi/201/operation-contract/operation-contract.json) declares the following field.

```json
{
  "diagnostics": {
    "item_not_found": {
      "status": 404,
      "error_codes": [
        "PowerBIEntityNotFound"
      ]
    }
  }
}
```

An undeclared code, a different HTTP status or the same response on another operation cannot establish this diagnosis. An uncertain outcome takes precedence. A diagnostic can tell the CLI that a saved item reference is stale. It cannot authorize a retry or settle a write.

## Missing OneLake paths

[OneLake 43](../../onelake/43/operation-contract/operation-contract.json) declares `diagnostics.path_not_found` through the pinned operation’s `x-spotultra-diagnostics` annotation. The CLI reports `path_not_found` for HTTP 404 with the exact code `PathNotFound`. This response was observed for a missing file in an existing folder and for a path with a missing parent folder.

The lakehouse reference stays intact. A failed read cannot establish whether an earlier upload took effect. An interrupted upload stays uncertain and the CLI does not resend it. A bare 404, another service code, or a different operation cannot trigger this diagnostic.

## Absence and recovery

The CLI checks `lifecycle.kind` equal to `absent` on the recovery read independently of the diagnostic declaration. A 404 alone never settles an interrupted write.

| Recovery read | Code with HTTP 404 | Decision |
| --- | --- | --- |
| [Power BI 164](../../power-bi/164/operation-contract/operation-contract.json) | `PowerBIEntityNotFound` | Settle an interrupted workspace model deletion. |
| [Fabric 381](../../fabric/381/operation-contract/operation-contract.json) | `ItemNotFound` | Report an interrupted shortcut creation as not made. |

On Fabric 353 and 381, `EntityNotFound` identifies a missing resource for diagnostics only. It does not prove the outcome of a write. A missing parent item on Fabric 353 can explain a failed connections read but cannot settle a write. Personal model reads and OneLake file reads lack a verified absence rule. Inconclusive responses leave the interrupted write uncertain.

## Shared CLI conventions

The MCP package uses a generated copy of the shared argument, control, status, layout and definition-part fields. The inputs are [tools](../../cli/exchange/tools.yaml), [layout](../../cli/exchange/layout.yaml), [kinds](../../cli/exchange/kinds.yaml) and the [notebook format](../../cli/profiling-kit/notebook.yaml). From the MCP checkout, run `python3 scripts/cli-exchange.py check --corpus ../spotultra-corpus` to detect drift and use `build` in place of `check` to regenerate after review. Path containment, dispatch, recovery decisions and supported capabilities remain in MCP.

## Maintenance and compatibility

After changing a binding, run `node tools/cli-bindings/cli.mjs` and `node --test tools/cli-bindings/test/`. Check both variants against their respective contracts. The checks reject missing or retired operations, duplicate IDs, administrative routes, mismatched identities, invalid fields and missing required inputs.

MCP loads the table once per CLI runtime. It decides which capabilities, read or write effects and logical inputs each handler supports. It verifies the contract digest and the allowed request slots, rejects administrative routes and retains control of execution. The model read, refresh start and refresh history bindings supply both workspace variants for [Power BI refresh execution](power-bi-refresh-execution.md). The run, history and detail bindings also supply the contracts for [Fabric job execution](fabric-job-execution.md). The [Fabric tracking contracts](lifecycle-policies.md) identify the status and result reads.

The sparse checkout includes the operation bindings and the runtime files listed above. Shared YAML conventions are compiled into the MCP package. Update the reader and installed corpus together and restart MCP. The CLI runtime refuses to start if it cannot load or validate the bindings.
