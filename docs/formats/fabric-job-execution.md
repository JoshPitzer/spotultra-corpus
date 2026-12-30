# Fabric job execution

The [CLI bindings](cli-operation-bindings.md) select three live Fabric scheduler operations. Each operation contract declares its part of job execution under `job`, and so do the two operations that schedule a job. MCP uses the run operation’s existing lifecycle links to check which reads belong to it.

| Contract | Role | Fields |
| --- | --- | --- |
| [Fabric 370](../../fabric/370/operation-contract/operation-contract.json) | `run` | `job_types` and `execution` map item types to scheduler inputs and encode parameters. `inputs` names the request inputs that hold the job type, the execution object and the list of parameters. |
| [Fabric 367](../../fabric/367/operation-contract/operation-contract.json) | `list` | `start` names the timestamp used to identify a run. `unqualified_start_suffix` supplies UTC when the timestamp has no zone. |
| [Fabric 368](../../fabric/368/operation-contract/operation-contract.json) | `detail` | `id` identifies a job instance. `failure_message` locates the service error message. |
| [Fabric 372](../../fabric/372/operation-contract/operation-contract.json) and [375](../../fabric/375/operation-contract/operation-contract.json) | `schedule` | `job_types`, `inputs` and `execution`, as for `run`, without a list of parameters in `inputs`. |

Both reads must expose compatible ID, timestamp, status and failure fields. The caller uses the same field mappings for list entries and individual instances.

## Running a job

`job_types` maps each supported item type to a case-sensitive scheduler value and the encoding for each string argument. Each job type must be among the [run operation’s declared choices](../../fabric/370/operation-contract/operation-contract-value-source.json). The `execution` object names the parameter map, value field and type field inside the execution object.

| Item type | Job type | Example with a single argument |
| --- | --- | --- |
| Notebook | `RunNotebook` | `{"parameters":{"region":{"value":"west","type":"string"}}}` |
| DataPipeline | `Pipeline` | `{"parameters":{"region":"west"}}` |

For these job types the generic run takes parameters only here: the `parameters` list of the request is refused for a pipeline and dropped for a notebook. A null `parameter_type` selects a plain value. Otherwise the handler wraps each value with the declared type. The CLI still decides which item types its tools support and validates the supplied arguments.

## Scheduling a job

A schedule keeps the parameters in the same execution object, but a notebook takes them there in another form. Where a job type has `parameter_name`, the parameters are a list, and this member of each entry holds the name. Without it they are an object with one entry for each name.

| Item type | Job type | Example with a single argument |
| --- | --- | --- |
| Notebook | `RunNotebook` | `{"parameters":[{"name":"region","type":"String","value":"west"}]}` |
| DataPipeline | `Pipeline` | `{"parameters":{"region":"west"}}` |

## Tracking a job

The `run_job` contract (`fabric/370`) links to the list (`fabric/367`) and the detail read (`fabric/368`). The list contract supplies the collection path. The polling read’s `completion` supplies the status field and its pending, successful and failed values. These groups must be disjoint and cover the status enum shared by both reads.

Dots in `failure_message` select nested fields. An explicit time zone takes precedence over the default UTC suffix.

MCP owns dispatch, polling delays, exclusive job adoption and interruption recovery, including its clock tolerance. If a listed state is missing or unknown, the CLI reports uncertainty and avoids starting another exclusive job.

## Maintenance

Maintain `x-spotultra-job` on the corresponding operations in the [pinned item job specification](../../tools/sources/authoring/fabric-jobs/actions/item-jobs.json), and for the two schedule operations in the [item schedule specification](../../tools/sources/authoring/fabric-items/actions/job-schedules.json). The operation updater copies each annotation into the contract’s `job` field. Keep the existing job-type value source, status enum and lifecycle declarations in sync with the source.

Run `node tools/cli-bindings/cli.mjs`, `node --test tools/cli-bindings/test/` and the job tracking checks in [CONTRIBUTING.md](../../CONTRIBUTING.md). Use the matching MCP reader and installed corpus together.
