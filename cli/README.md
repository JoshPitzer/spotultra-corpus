# Files the SpotUltra CLI and SpotUltra MCP read

The corpus ships this folder, and the CLI and the MCP read it from the installed corpus. The CLI package holds no copy. The CLI's own guides, help and messages ship with the CLI.

- `profiling/`: the source files that say what the profiler asks each kind of source, and the [guide](profiling/README.md) to them. `spotultra catalog init` copies the shipped set into the catalog.
- `profiling-kit/`: the profiling notebook the CLI deploys to Fabric. `notebook.yaml` lists its cells in order, `cells/` holds their code, `kit/` their settings and messages, `pipeline.yaml` the pipeline that runs it and `route.yaml` the names both sides use.
- `settings/report-templates/`: the report template and logos `spotultra catalog init` installs for the user.
- `settings/preview/`: the sample model and report that show a template, and the list of visuals the shipped template is completed from.
- `settings/visual-authoring/`: what each Power BI visual supports, one file per visual.
- `exchange/tools.yaml`: the `spotultra/cli` server, its tools, arguments, controls and replies, and the error codes the CLI acts on.
- `exchange/layout.yaml`: the names of the folders, files and records the CLI and the MCP write and read.
- `exchange/kinds.yaml`: the service item type of each item kind.
- `exchange/operations.yaml`: the live API operation and request slots of each CLI role, for the MCP.
- `exchange/deployment.json`, `exchange/schedules.json`, `exchange/responses.json` and `model/queries.json`: the deployment, schedule, response and model query settings the MCP reads.

[CLI operation bindings](../docs/formats/cli-operation-bindings.md) describes the files the MCP reads.
