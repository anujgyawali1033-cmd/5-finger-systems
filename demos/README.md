# Five-Finger Workflows

Five small n8n templates for recurring business tasks. Import one, run it with the included sample, and inspect the output before connecting it to your own tools.

```mermaid
flowchart LR
    A[Run manually] --> B[Edit sample input]
    B --> C[Apply workflow rules]
    C --> D[Review output]
```

## Pick a workflow

| Workflow | Sample output |
| --- | --- |
| [01 · Personal Assistant](workflows/01-personal-assistant.json) | A daily brief with an ordered agenda and a list of open tasks. |
| [02 · Email](workflows/02-email.json) | An inquiry reply draft, a manual-review decision, or a follow-up suppression decision. |
| [03 · Invoice](workflows/03-invoice.json) | USD line totals and a subtotal calculated in cents, ready for review. |
| [04 · Content](workflows/04-content.json) | A caption, a short-video outline, and an image brief based on one topic. |
| [05 · Calls](workflows/05-calls.json) | A callback brief when the request and permission are both present, or a no-callback decision. |

## Run your first example

1. Open your n8n instance and download one of the JSON files above using GitHub’s raw file download.
2. In a new n8n workflow, open the workflow menu and choose **Import from File**. Select the downloaded JSON. [n8n import guide](https://docs.n8n.io/workflows/export-import/)
3. Keep the workflow inactive. Choose **Execute workflow** and open the last node to inspect its output.
4. Open **Edit sample input**, change the example JSON, and run it again. For Email, change `optedOut` to `true` to see the draft suppressed. For Calls, change `callbackPermission` to `false` to see the no-callback result.

The included templates use three built-in nodes: Manual Trigger, Edit Fields, and Code. They take synthetic inputs and return items in n8n. They require no community nodes, external accounts, credentials, or model API. They never send messages, publish posts, issue invoices, or place calls. The invoice sample handles USD subtotals only. The content sample creates text drafts and briefs.

## Connect your own tools

Start with a read-only source and keep the output visible in n8n. Connect an action only once you have checked the result against a few representative inputs and put a human review step before the action.

| Workflow | Optional source or destination | Before connecting an action |
| --- | --- | --- |
| Personal Assistant | A calendar and a task list | Start with read-only access. Confirm which calendars and tasks the brief can include. |
| Email | Gmail or another mailbox | Create drafts first. Keep consent, opt-outs, and reply state in a persistent store before adding follow-ups. |
| Invoice | An accounting system or spreadsheet | Review amounts, currency, tax treatment, and customer details. Use a stable invoice reference to prevent duplicates before issuing anything. |
| Content | A document, asset library, or publishing queue | Review the exact copy, asset, destination, and scheduled time before publishing. |
| Calls | A call log or telephony provider | Confirm permission and review the exact contact and purpose before any callback. |

Use n8n’s credential store for provider access. If you move a workflow to an unattended trigger, add persistent deduplication for any action and configure a local error workflow and alerts. The five examples can be installed and adapted independently.

For a connected version of the five systems, see the [architecture and staging guide](architecture.md).

## Check changes

With Node.js 22 or later, run `node --test verify.cjs` from the repository root. The checks verify the workflow graph and execute its transformation code against sample data and edge cases. n8n itself is the only runtime dependency for importing and running the examples in its editor.

If an example behaves differently on your setup, open an issue with the workflow name, your n8n version, and a synthetic input that reproduces it.

## License

[MIT](LICENSE)
