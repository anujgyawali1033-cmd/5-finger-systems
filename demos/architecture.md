# Build from a starter to a connected system

Use each starter to verify the data and the decision first. Then add sources, persistent state, and actions one at a time in an isolated n8n project. This guide describes how the larger system fits together. The workflow JSON in this repository implements the manual examples in the README.

```mermaid
flowchart LR
    R[Request or source event] --> V[Validate and map fields]
    V --> F[Choose a workflow]
    F --> D[Prepare the brief or draft]
    D --> H{Review needed?}
    H -- Yes --> A[Show exact proposed action]
    A --> S{Approved and still valid?}
    S -- Yes --> X[Perform approved action]
    S -- No --> L[Record decision]
    X --> L
    H -- No --> L
```

## Components and state

| Finger | Connected design | Before enabling a live action |
| --- | --- | --- |
| **Personal Assistant** | Read calendars and tasks, then combine them into a brief. An optional chat controller can route requests to separate calendar, contacts, email, and content workflows. | Keep read and write operations separate. Confirm the exact calendar event or record to be changed. |
| **Email** | Keep message intake, drafting, and source-backed replies separate from delivery. Store thread IDs and suppression state in a database as soon as a reply or opt-out arrives. | Check state immediately before any send. Show the recipient, subject, and exact body, and use a stable send key so a retry cannot deliver the same message twice. |
| **Invoice** | Separate incoming document intake, outgoing draft preparation, and invoice status tracking. Keep the accounting system as the source of truth for invoices and payments. | Check exact customer, line items, currency, and totals. Approve a saved draft before issuing it, and check for the same reference on retry. |
| **Content** | Keep copy, assets, and scheduling in a content queue. A single brief can feed different copy or media tools and still create one record for review. | Approve the exact copy, asset, channel, and scheduled time. Editing an approved item puts it back in review. |
| **Calls** | Store inbound call summaries and routing decisions. Prepare callback requests or appointment confirmations as separate work items. | Check permission and scope. Review the intended recipient, timing, and purpose. Log the provider’s resulting call ID against the work item. |

## Portability and dependencies

- Run the starters with n8n built-in nodes. Add Slack or Telegram only if you need a common interface. Give that interface access to the workflows it needs.
- Store workflow state in a data table or database once multiple runs need to share it. Keep each action's record ID, input version, decision, and result together.
- Add a model provider only for tasks that need language judgment, such as summarizing a message or shaping a draft. Validate the returned fields before the next step reads them.
- If you add parent and child workflows, import the child workflows first and reselect their IDs on the target instance. Configure its error workflow and credentials locally.
- In unattended runs, surface failures with the workflow name, record reference, and failure step. Keep private payloads and credentials out of alert messages.

## Try these cases in staging

1. Submit the same source event twice and check that it produces a single action or work item.
2. Reject a draft and verify that the action does not run. Edit an approved draft and verify that it goes back for review.
3. Simulate a reply or opt-out after an email draft is queued. Check that the workflow rechecks suppression before it can send.
4. Simulate an unavailable provider. Check that the error reaches the operator and that retrying won't repeat an action already accepted by the provider.
5. Run the system with empty or incomplete input and confirm that the result explains what needs attention.
