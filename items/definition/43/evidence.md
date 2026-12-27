# Item definition 43: deployment-plan

## Source

- [Deployment plan definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/deployment-plan-definition): the parts, the members of `plan.yml`, which are required, and the job type.
- [Plan schema 1.0.0](https://developer.microsoft.com/json-schemas/fabric/item/deploymentPlan/definition/plan/1.0.0/schema.json), named in the article's example: the only value of `$schema`, and the form of `version`.
- [Common schema 1.0.0](https://developer.microsoft.com/json-schemas/fabric/item/deploymentPlan/definition/common/1.0.0/schema.json), which the plan schema refers to: `dependsOn` of an action, `parameters`, `options`, and the rules for names.
- [Variable reference schema 1.0.0](https://developer.microsoft.com/json-schemas/fabric/common/variableReference/1.0.0/schema.json), which the common schema refers to: a parameter value is any value or a `$(...)` reference.
- [Deployment plan actions](https://learn.microsoft.com/en-us/fabric/cicd/deployment-plan/deployment-plan-actions), linked from the article: the item types an action can run, and the limits.
- [Troubleshoot deployment plans](https://learn.microsoft.com/en-us/fabric/cicd/deployment-plan/deployment-plan-troubleshoot): what makes a plan refused when it is saved.
- [Deployment plan examples](https://learn.microsoft.com/en-us/fabric/cicd/deployment-plan/deployment-plan-sample-plans): that `dependsOn` and not position sets the order, and that `logicalId` is the ID Git integration uses.
- [What is a deployment plan](https://learn.microsoft.com/en-us/fabric/cicd/deployment-plan/deployment-plan-overview): the limits, and the active value set of a Variable library.
- [Create a deployment plan](https://learn.microsoft.com/en-us/fabric/cicd/deployment-plan/how-to-create-deployment-plan): when an item gets its logical ID.
- [Automate deployments with a deployment plan](https://learn.microsoft.com/en-us/fabric/cicd/deployment-plan/deployment-plan-automation): how a plan is attached to a bulk import.
- [NotebookUtils variable library utilities](https://learn.microsoft.com/fabric/data-engineering/notebookutils/notebookutils-variable-library): the form `$(/**/library/variable)`, given there for notebook code.
- [Schedule a user data function](https://learn.microsoft.com/fabric/data-engineering/user-data-functions/schedule-functions): the parameter `FunctionName`, given there for a schedule.

## Service behaviour

Tested on 2026-12-23, 2026-12-24 and 2026-12-25 (UTC) in a development tenant. Plans were saved with create and update, each differing in one member, and run by attaching them to a bulk import (`fabric/827`) into the workspace that held them or received them in the same import. `options`, the order and a pre action were also tested with a deployment pipeline (`fabric/32`), and `options` with an update from Git (`fabric/317`). Each result is what Fabric answered or stored, how the jobs ended, or what they wrote. A plan refused on save always got `InvalidContent`, which does not name the cause, so the cause is the one change made.

### Where the service differs from Microsoft's pages, or says more

Keep these as they are when the source is read again. Change one only on a new test.

| Entry | Result |
| --- | --- |
| `actionName` is an action in the same list | The source refuses only a pre action that depends on a post action. Fabric also refused a post action that depends on a pre action. A chain inside either list was accepted |
| Action names are unique across both lists | A pre action and a post action whose names differ only in case were refused |
| `type` is `Execute` | Another word was accepted on save. The import then refused an unknown word, `RunNotebook` and `execute` with `UnknownError`, before anything ran |
| Parameters do not reach a data pipeline | A pipeline that waits as long as its parameter says ran with the default, with the value sent as a number and as text. The same value sent in a direct run of the pipeline was used |
| `value` is a string, number or boolean | Any JSON type was accepted on save. A notebook received a string, an integer, a decimal and a boolean with their types. With a list or an object its job failed: the value could not be converted. With a null the import was answered with `InternalServerError` and no job started |
| `$(/**/library/variable)` | No page on plans shows the form; it is the one for notebook code. The notebook received the variable's value from the library's active value set. `$(library/variable)` and a form that starts with the workspace name were refused on save. A variable that does not exist, and `$(word)`, were accepted on save, and the job failed to start |
| The item of an action can be deployed in the same operation | An item new to the workspace, in a group with no `dependsOn` or in no group, was deployed before the action ran it. A Variable library new to the workspace, placed in the same two ways, was there when a parameter referred to it |
| A Dataflow Gen2 can run twice | The source says that the second use is blocked. Two actions on one dataflow, chained and not chained, both ran and completed, one after the other, so the entry has no such rule |
| A user data function needs `FunctionName` and `isPublicEndpointEnabled` | The pages on plans list the item type and name neither. With the endpoint on, `FunctionName` and the function's own text and integer parameters, the job completed and the function wrote the file with the right content. The runs that failed used other functions, all with the endpoint off. That the endpoint decides was shown for item 38, in direct `Execute` jobs of two functions that differ only in this setting and their name ([item 38](../38/evidence.md)) |
| `options` is not in the entry: it did not change the active value set on any route | The source says that a plan can set it. `ActiveValueSet` was accepted on save. When a bulk import, an update from Git or a pipeline deployment created the library, the operation succeeded and the default value set stayed active. When any of them updated the library, it failed: with `InvalidImportOption` on import and from Git, and with `CopyOverwriteResult.GenericError` in the pipeline. The same update succeeded without the option, or from Git without the plan |
| Where `logicalId` comes from | Getting or listing the item returned it. The `.platform` part of getDefinition showed a zero GUID, also for an item that had one. Items made with a create call had null, and a `.platform` part with one did not change that for a plan. A bulk import took the one in `.platform`. `fabric/802` set one on a pipeline, and an action then ran it; a commit to Git also filled in a null one. A pipeline deployment gave the new items in the target the same logical IDs as in the source, so one plan serves both stages |
| `logicalId` of a job is not an item ID | An action with an item ID was refused with `UnknownError`, as was one with an unknown logical ID |

### Confirmed as the source states it

| Entry | Result |
| --- | --- |
| `plan.yml` | A create with another part name was refused. A create with no definition gave a plan with no groups |
| `$schema` and `version` | A plan without either, with another `$schema`, or with a `version` of one number was refused. `1.1.0` was accepted |
| Required members | A plan was refused without a group's `name` or `logicalId`, an action's `name` or `job`, a job's `type` or `logicalId`, a parameter's `name` or `value`, or the name in a `dependsOn` element |
| Names | 60 characters were accepted. 61, none, and a leading space were refused. So were two groups whose names differ only in case |
| `logicalId` of a group | Text that is not a GUID, the zero GUID, and one item in two groups were refused |
| `dependsOn` | An unknown group or action, a group that names itself, and a cycle of groups or of actions were refused |
| Order | Groups and actions listed in reverse ran in the order of `dependsOn`, and the post action ran after its group's item was deployed. A pipeline deployment kept the order too, and its pre action ran in the target workspace |
| What an action cannot run | A pre action on its own group's item was refused, and so was a pre or post action on the item of a group that depends on its group. A post action on its own group's item was accepted, and ran |
| Limits | 20 pre actions and 20 parameters were accepted. 21 of either, and 21 post actions, were refused |
| Parameter names | Letters, digits, `_` and `-` were accepted. A leading digit, a space, a dot, and two names equal or differing only in case were refused |
| Item types | A notebook, a data pipeline, a Dataflow Gen2, a copy job and a user data function ran, and the copy job wrote its table. A Variable library as an action was refused by the import |
| An update replaces everything | After an update with one group, only that group was stored |

## Decisions

- `.platform` is left out. The article marks it as not required, and no create needed it.
- `groups` is marked as required, as the article states. Fabric accepts a plan without it, or with an empty list, but such a plan holds nothing to order or run.
- `required` on `job` and its `logicalId` follows the article. The schemas do not require them, and Fabric does.
- `options` is left out, because on all three routes it does nothing or makes the deployment fail.
- `definition.format` with `DeploymentPlanFormat` was accepted on create and update. No request needed it, so the entry does not name it.
- A parameter's name has the rule of the schema's pattern. The schema's description leaves out the leading underscore.
- The members of an action are stated once, under `preActions`.
- Left out because a normal plan does not meet them: the limits of 1 MB, 1,000 groups, 1,000 dependencies on a group and 20 on an action, 255 characters in a parameter name, and no space at the start or end of a name. They come from the sources. Only the space at the start was tested.
- A failed deployment is not rolled back. That belongs to the operations that run a plan, not to the definition.
