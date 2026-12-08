import test from 'node:test';
import assert from 'node:assert/strict';
import {createProject, validateProject, renderStaticSite, escapeHtml} from '../packages/template-engine/index.js';

test('creates and validates a project', () => {
  const project = createProject({id:'demo', name:'Demo', tagline:'A tagline', services:['One']});
  assert.equal(validateProject(project).valid, true);
  assert.equal(project.templateId, 'demo');
});

test('rejects incomplete projects', () => {
  assert.equal(validateProject({}).valid, false);
});

test('escapes generated content', () => {
  const html = renderStaticSite({templateId:'x', company:'<script>', tagline:'Safe', services:[]});
  assert.equal(html.includes('<script>'), false);
  assert.equal(escapeHtml('&'), '&amp;');
});
