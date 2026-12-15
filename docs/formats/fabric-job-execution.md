# Fabric job execution

The root file `fabric-job-execution.json` declares how the CLI calls the generic Fabric item job scheduler. Its document name is `fabric-job-execution`. The [CLI bindings](cli-operation-bindings.md) identify the operations and supply their request slots.

## Running a job

`job_types` maps each supported item type to a case-sensitive scheduler value and the encoding for each string argument. The `execution` object names the parameter map, value field and type field inside the execution object.

| Item type | Job type | Example with a single argument |
| --- | --- | --- |
| Notebook | `RunNotebook` | `{"parameters":{"region":{"value":"west","type":"string"}}}` |
| DataPipeline | `Pipeline` | `{"parameters":{"region":"west"}}` |

A null `parameter_type` selects a plain value. Otherwise the handler wraps each value with the declared type. The CLI still decides which item types its tools support and validates the supplied arguments.

## Tracking a job

The `run_job` contract (`fabric/370`) links to the list (`fabric/367`) and the detail read (`fabric/368`). The list contract supplies the collection path. The polling read’s `completion` supplies the status field and its pending, successful and failed values. These groups must be disjoint and cover the status enum shared by both reads. The policy file does not repeat these groups.

The `instance` object identifies the job ID, start timestamp and failure message in both responses. Dots in the message path select nested fields. For timestamps without an explicit zone, `unqualified_start_suffix` supplies UTC. An explicit zone takes precedence.

MCP owns dispatch, polling delays, exclusive job adoption and interruption recovery, including its clock tolerance. If a listed state is missing or unknown, the CLI reports uncertainty and avoids starting another exclusive job.

## Maintenance

Edit the policy alongside the contracts and job type value source. Run `node tools/cli-bindings/cli.mjs`, `node --test tools/cli-bindings/test/` and the job tracking checks in [CONTRIBUTING.md](../../CONTRIBUTING.md). Older clients ignore this root file. Clients that read it require a compatible copy at CLI startup.
