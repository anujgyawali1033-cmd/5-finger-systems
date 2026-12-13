# Workflow links

Reselect each child on your own n8n instance. The repository uses placeholders for the original workflow IDs.

| Parent workflow | Node | Child workflow |
| --- | --- | --- |
| [parent-slack-controller](systems/01-personal-assistant/parent-slack-controller.json) | `Tool: Email Agent` | [sub-email-agent](systems/01-personal-assistant/sub-email-agent.json) |
| [parent-slack-controller](systems/01-personal-assistant/parent-slack-controller.json) | `Tool: Calendar Agent` | [sub-calendar-agent](systems/01-personal-assistant/sub-calendar-agent.json) |
| [parent-slack-controller](systems/01-personal-assistant/parent-slack-controller.json) | `Tool: Contact Agent` | [sub-contact-agent](systems/01-personal-assistant/sub-contact-agent.json) |
| [parent-slack-controller](systems/01-personal-assistant/parent-slack-controller.json) | `Tool: Content Agent` | [sub-content-creator-agent](systems/01-personal-assistant/sub-content-creator-agent.json) |
| [parent-slack-controller](systems/02-email/parent-slack-controller.json) | `start_outreach` | [engine-sending-esp](systems/02-email/engine-sending-esp.json) |
| [parent-slack-controller](systems/02-email/parent-slack-controller.json) | `start_followups` | [engine-followup](systems/02-email/engine-followup.json) |
| [parent-agent](systems/03-invoice/parent-agent.json) | `Tool: Invoice Generator` | [sub-invoice-generator](systems/03-invoice/sub-invoice-generator.json) |
| [parent-agent](systems/03-invoice/parent-agent.json) | `Tool: Invoice Tracker` | [sub-invoice-tracker](systems/03-invoice/sub-invoice-tracker.json) |
| [parent-agent](systems/03-invoice/parent-agent.json) | `Tool: Invoice Receiver` | [sub-invoice-receiver](systems/03-invoice/sub-invoice-receiver.json) |
| [parent-agent](systems/04-social/parent-agent.json) | `Tool: Copywriter` | [sub-copywriter](systems/04-social/sub-copywriter.json) |
| [parent-agent](systems/04-social/parent-agent.json) | `Tool: Image Creator` | [sub-image-agent](systems/04-social/sub-image-agent.json) |
| [parent-agent](systems/04-social/parent-agent.json) | `Tool: Scheduler` | [sub-scheduler](systems/04-social/sub-scheduler.json) |
| [inbound-webhook](systems/05-calls/inbound-webhook.json) | `Run Inbound Agent` | [sub-inbound-call](systems/05-calls/sub-inbound-call.json) |
| [parent-agent](systems/05-calls/parent-agent.json) | `Tool: Outbound Calls` | [sub-outbound-call](systems/05-calls/sub-outbound-call.json) |
| [parent-agent](systems/05-calls/parent-agent.json) | `Tool: Inbound Calls` | [sub-inbound-call](systems/05-calls/sub-inbound-call.json) |
| [parent-agent](systems/05-calls/parent-agent.json) | `Tool: Confirmations` | [sub-confirmation](systems/05-calls/sub-confirmation.json) |
