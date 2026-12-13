// HF-721: the Home page explains Hermes and Linear and presents Claude, ChatGPT,
// SuperGrok and Nous Portal (HF-866) as peer plans. Claude is the current lead, not a permanent one,
// and Claude runs on subscription quota with no API-key fallback.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const read = (relativePath) => readFile(path.join(root, relativePath), 'utf8');

const home = await read('src/pages/index.astro');
const plans = await read('src/components/PlansCard.astro');
const base = await read('src/layouts/Base.astro');

const hero = await read('src/components/Switchboard.astro');
assert.ok(hero.includes('Your own agent.') && hero.includes('Built on <em>Hermes.</em>'));
assert.match(hero, /isolated workspace per agent and progress you can follow in Linear/);
assert.match(home, /Claude, ChatGPT, SuperGrok and Nous Portal each use the agent’s own login/);
assert.match(home, /Follow longer jobs in Linear/);
assert.match(home, /Claude is the starter default/);
assert.match(home, /Choose Grok, Claude, ChatGPT or a model from Nous Portal for your main chat/);
assert.match(home, /primary_plan: grok/);
assert.ok(home.includes("['Grok','Grok']"), 'Grok belongs in the homepage integration strip');
assert.match(home, /<h3>Pick a model for each job<\/h3>/);
assert.match(home, /Claude means your subscription quota, not API billing\./);
assert.match(home, /no API key and no\s+pay-per-token fallback/);
assert.doesNotMatch(home, /Claude-first|Tuned for your Claude plan|Tuned for the Claude plan/);
assert.match(base, /Claude, ChatGPT, SuperGrok or Nous Portal plan/);
// HF-866: coding plans and OpenRouter are opt-in; OpenRouter is never a fallback.
assert.match(home, /Coding plans \(Kimi Code, GLM\s+Coding Plan, Alibaba Coding Plan\) and OpenRouter are one line each to add/);
assert.match(home, /OpenRouter bills per token, so it is never a fallback/);
assert.doesNotMatch(home, /Gemini|Copilot/);
assert.doesNotMatch(home, /Nine starter defaults/);

// Plans card: four plans as peers, the lead marked as temporary.
for (const plan of ['Claude', 'ChatGPT', 'SuperGrok', 'Nous Portal']) {
  assert.match(plans, new RegExp(`<b>${plan}</b>, plan login`), `${plan} missing from PlansCard`);
}
assert.match(plans, /leads this week/);
assert.match(plans, /API key fallback: <b>none set<\/b>/);
assert.doesNotMatch(plans, /Codex/);

console.log('Plans copy checks passed.');
