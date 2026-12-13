const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const names = [
  '01-personal-assistant', '02-email', '03-invoice', '04-content', '05-calls',
];

const workflows = Object.fromEntries(names.map(name => {
  const filename = path.join(__dirname, 'workflows', `${name}.json`);
  return [name, JSON.parse(fs.readFileSync(filename, 'utf8'))];
}));

function run(name, overrides = {}) {
  const [, sample, transform] = workflows[name].nodes;
  const json = { ...JSON.parse(sample.parameters.jsonOutput), ...overrides };
  const $input = { first: () => ({ json }) };
  const result = vm.runInNewContext(`(function () {\n${transform.parameters.jsCode}\n})()`, { $input }, { timeout: 500 });
  return JSON.parse(JSON.stringify(result))[0].json;
}

test('all templates start manually and use only local data and transformation nodes', () => {
  for (const workflow of Object.values(workflows)) {
    assert.equal(workflow.active, false);
    assert.deepEqual(workflow.settings, { executionOrder: 'v1' });
    assert.deepEqual(workflow.nodes.map(node => node.type), [
      'n8n-nodes-base.manualTrigger', 'n8n-nodes-base.set', 'n8n-nodes-base.code',
    ]);
    assert.ok(workflow.nodes.every(node => !Object.hasOwn(node, 'credentials')));
    const [trigger, sample, transform] = workflow.nodes;
    const destination = node => ({ main: [[{ node: node.name, type: 'main', index: 0 }]] });
    assert.deepEqual(workflow.connections, {
      [trigger.name]: destination(sample),
      [sample.name]: destination(transform),
    });
  }
});

test('assistant sorts the agenda and filters completed tasks', () => {
  const events = [{ time: '15:00', title: 'Later' }, { time: '09:00', title: 'First' }];
  const output = run('01-personal-assistant', { events });
  assert.deepEqual(output.agenda.map(event => event.title), ['First', 'Later']);
  assert.deepEqual(output.openTasks, ['Update checklist']);
  assert.throws(() => run('01-personal-assistant', { events: null }), /arrays/);
});

test('email drafts inquiries, suppresses opt-outs, and routes other messages for review', () => {
  assert.equal(run('02-email').route, 'review_draft');
  assert.equal(run('02-email', { optedOut: true }).draft, null);
  assert.equal(run('02-email', { intent: 'unsubscribe' }).route, 'suppress_follow_up');
  assert.equal(run('02-email', { intent: 'unknown' }).route, 'manual_review');
});

test('invoice totals use integer cents and reject unsupported or unsafe numbers', () => {
  assert.equal(run('03-invoice').subtotalCents, 20000);
  assert.throws(() => run('03-invoice', { currency: 'EUR' }), /USD/);
  assert.throws(() => run('03-invoice', { lines: [{ description: 'Sample', quantity: 2, unitPriceCents: Number.MAX_SAFE_INTEGER }] }), /too large/);
});

test('content creates reviewable text and rejects an empty brief field', () => {
  const result = run('04-content');
  assert.equal(result.status, 'review_draft');
  assert.equal(result.videoOutline.length, 3);
  assert.ok(result.caption.includes('synthetic messages'));
  assert.throws(() => run('04-content', { topic: ' ' }), /topic/);
});

test('calls require both request and permission before drafting a callback', () => {
  assert.equal(run('05-calls').route, 'review_callback');
  assert.equal(run('05-calls', { callbackRequested: false }).callbackDraft, null);
  assert.equal(run('05-calls', { callbackPermission: false }).route, 'no_callback');
});
