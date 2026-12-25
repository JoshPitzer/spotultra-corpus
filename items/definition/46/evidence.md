# Item definition 46: apache-airflow-job

## Source

Microsoft publishes no definition article for this type. The entry rests on these pages and files, read on 2026-12-23:

- [airflow_definition.py](https://github.com/microsoft/fabric-airflow-api-client-sample/blob/7130c84adcd34923a3719fc726292fe093b3d51a/Python/src/fabric/airflow/client/model/airflow_definition.py) in Microsoft's Airflow API client sample: the content file's name, its members and their types, and when to use `poolId` or `poolName`.
- [airflow_item_definition_helper.py](https://github.com/microsoft/fabric-airflow-api-client-sample/blob/7130c84adcd34923a3719fc726292fe093b3d51a/Python/src/fabric/airflow/client/helper/airflow_item_definition_helper.py), same repository: the parts it sends, and DAG files under `dags/`.
- [constants.py](https://github.com/microsoft/fabric-airflow-api-client-sample/blob/7130c84adcd34923a3719fc726292fe093b3d51a/Python/src/fabric/airflow/client/helper/constants.py), same repository: the two starter pool IDs.
- [sample_crud.py](https://github.com/microsoft/fabric-airflow-api-client-sample/blob/7130c84adcd34923a3719fc726292fe093b3d51a/Python/samples/sample_crud.py), same repository: the form of an override key, the conflict with `dags/requirements.txt`, and that an update cannot change the compute.
- [The Airflow job sample](https://github.com/microsoft/fabric-cicd/tree/main/sample/workspace/sample%20apache%20airflow%20job.ApacheAirflowJob) in fabric-cicd: the same content file name and frame, beside `dags/dag1.py`.
- [base.go](https://github.com/microsoft/terraform-provider-fabric/blob/main/internal/services/apacheairflowjob/base.go) and [the test fixture](https://github.com/microsoft/terraform-provider-fabric/blob/main/internal/testhelp/fixtures/apache_airflow_job/apacheairflowjob-content.json.tmpl) in the Terraform provider: the same content file name and frame.
- [CI/CD for Apache Airflow](https://learn.microsoft.com/fabric/data-factory/cicd-apache-airflow-jobs): Git sync is removed by an import, and a custom pool cannot be created together with files.
- [Enable Azure Key Vault](https://learn.microsoft.com/fabric/data-factory/apache-airflow-jobs-enable-azure-key-vault): the form of an override key.
- `tools/sources/authoring/apache-airflow-job/actions/apache-airflow-job.json`, the spec copy of `fabric/123` and `fabric/146`: an update overrides the definition.
- [What is an Apache Airflow job?](https://learn.microsoft.com/fabric/data-factory/apache-airflow-jobs-concepts): the one supported Airflow version, and that it cannot be changed in an existing job.
- [Workspace settings](https://learn.microsoft.com/fabric/data-factory/apache-airflow-jobs-workspace-settings): the starter pool shuts down when idle, a custom pool stays on.
- The [REST reference](https://learn.microsoft.com/en-us/rest/api/fabric/apacheairflowjob/items/create-apache-airflow-job) and the [API capabilities page](https://learn.microsoft.com/fabric/data-factory/apache-airflow-jobs-api-capabilities): two other names for the content file, both refused (below).

## Service behaviour

Tested on 2026-12-23 and 2026-12-24 (UTC) in a development tenant, with creates and updates of Airflow jobs on the default starter pool. Each result is what Fabric answered, what the definition, compute, settings, library and environment reads returned afterwards, or what a DAG wrote when it ran.

### Where the service differs from Microsoft's pages, or says more

Keep these as they are when the source is read again. Change one only on a new test.

| Entry | Result |
| --- | --- |
| The content file is `apacheairflowjob-content.json` | The sources give three names. The same content under `ApacheAirflowJobV1.json` or `ApacheAirflowJob.json` was refused with `UnknownError`. A definition read back uses the name in the entry |
| `computePool` on an update | Not described in any source. An update of a starter pool job that sent only `poolId`, only `poolName`, or no `computeProperties` was accepted, and the compute then read as a custom or unassigned pool that is always on. Sending the original compute again was refused with `ErrorUpdatingAirflowIntegrationRuntime`: a custom pool cannot be changed to the starter pool. With `computePool` set to `StarterPool`, alone, with `poolId`, or with everything read back, the job stayed on the starter pool. A create does not need it: one with `poolId` alone gave the starter pool, and so did one with the whole compute read from another job |
| `enableAADIntegration` | Not described in any source. A create that sent `false` stored `true`, as did every create without it. An update without it stored `false`; one that sent `true` kept `true` |
| `airflowEnvironment` is `FabricAirflowJob-1.0.0` | A create without it stored this value. A create with `FabricAirflowJob-2.0.0` was accepted, and stored and started 1.0.0. A made-up name was refused with `UnknownError`. An update to 2.0.0 was refused because it does not match the job's runtime |
| `airflowEnvironment` on an update | An update without `airflowProperties`, or with it empty, was refused with `UnknownError`. With this member alone it was accepted |
| `computeProperties` is required | A create without it was refused with `UnknownError`, as was content of `{}`, an empty `properties`, or `type` alone. An empty `computeProperties` was accepted and gave the starter pool, which was the workspace's default |
| A `dags/requirements.txt` part is dropped | The source says it conflicts with `airflowRequirements`. Fabric dropped it without an error, on a create and an update with that list, and on a create and an update without it |
| `dags/` and `plugins/` take any file | A `.sql` file, a `.py` file in a sub-folder, a file under `plugins/`, and a name with a space, a plus sign and an accent were all kept. A file under another folder was dropped without an error |
| Files written by a DAG | Not in any source. A file that a DAG wrote in `dags/` came back as a part of the definition |
| `type` is not in the entry | The sources disagree on its value. A create without it, or with `ApacheAirflowJob`, stored `Airflow` and was otherwise the same |

### Confirmed as the source states it

| Entry | Result |
| --- | --- |
| Settings can be left out of a create | A create with only `poolId` was accepted. Triggerers were off, and there were no packages, overrides or variables |
| The content file is required | A create and an update with only a DAG part were refused with `UnknownError` |
| `airflowRequirements`, `airflowConfigurationOverrides`, `environmentVariables`, `enableTriggerers` | The settings and library reads of the started environment returned the values sent. A running DAG imported the package, and read the variable and the overridden setting |
| `dags/` and `plugins/` parts | Airflow loaded a DAG sent with the create and ran its task. A later DAG imported a module from `plugins/` |
| `poolId` or `poolName` | A create with either gave the starter pool. An unknown ID or name was refused with `AirflowPoolTemplateIdNotFound` or `AirflowPoolTemplateNameNotFound` |
| An update replaces everything | Files left out were deleted, and packages, overrides and variables left out were cleared. Triggerers were turned off |

### Also seen, not in the entry

- The environment read as started right after a create, without a start request. An update of a stopped job left it stopped, and one of a started job left it started.
- Fabric does not check a package name: a job with a package that does not exist was created, and its environment read as started.
- Fabric does not check the form of an override key: a key in another form was stored. A number as a variable's value was stored too.
- Some overrides are reserved: `AIRFLOW__CORE__DAGS_ARE_PAUSED_AT_CREATION` was refused with `AirflowEnvVariablesConflict`, on create and on update. The error names the key, so the entry leaves this out.
- One job, created with a package, a plugin and an override key in another form, never wrote its DAG's report, even after a restart. The same content without that key gave the report in another job, and there the DAG still loaded once the key was added. The cause was not found.
- An unknown `computePool` in an update was accepted, and the job stayed on the starter pool.

### Not tested

- A job on a pool template: `poolName` or `poolId` of a template, the rule that such a job is not created together with files, and what an update must send to keep its pool. It needs a pool template in the workspace. That files can be added afterwards with the file operation was seen on a starter pool job.
- The starter pool that does not shut down. It was left out of the tests because it runs until it is stopped.
- Starting a job whose pool an update had changed, for the same reason. That it never stops rests on the shutdown policy that the compute read returned.
- Whether Airflow applies an override key in another form than the entry gives.
- Whether an update removes the job's Git sync settings. The source says so of an import through Git integration. It needs a connected Git repository.

## Decisions

- `.platform` is left out. No create or update needed it.
- The Git sync warning is left out, since no source says it of an update.
- `computeProperties` read back also holds `computeSize`, `extraNodes`, `enableAutoscale`, `enableAvailabilityZones` and `vnetEnabled`, and `airflowProperties` holds `airflowVersion`, `pythonVersion` and sometimes `packageProviderPath`. Fabric fills them in, so they are left out.
- The ID of the starter pool that does not shut down is left out, since it was not tested.
- The soft limit of 50 DAGs is left out.
- `airflowProperties` and its `airflowEnvironment` are marked `required_on` update: a create does without them. What only a create does with `computeProperties`, `computePool` and `enableAADIntegration` stands under `on_create`.
