import test from 'node:test';
import assert from 'node:assert/strict';
import { buildWaMessage, validateLead, waUrl, MAX_MESSAGE_LENGTH } from '../public/assets/js/wa.js';

const lead = { name: ' Ana ', goal: 'Hormonologia e Energia', format: 'Online (Telemedicina)', shift: 'Manhã', consent: true };

test('mensagem completa inclui todos os campos e respeita o limite', () => {
  const msg = buildWaMessage(lead);
  assert.match(msg, /Me chamo Ana\./);
  assert.match(msg, /Objetivo: Hormonologia e Energia/);
  assert.match(msg, /Turno de preferência: Manhã/);
  assert.ok(buildWaMessage({ ...lead, name: 'x'.repeat(2000) }).length <= MAX_MESSAGE_LENGTH);
});

test('turno é opcional', () => {
  assert.doesNotMatch(buildWaMessage({ ...lead, shift: '' }), /Turno/);
});

test('validação exige nome, objetivo, formato e consentimento LGPD', () => {
  assert.equal(validateLead(lead), '');
  for (const k of ['name', 'goal', 'format', 'consent']) assert.notEqual(validateLead({ ...lead, [k]: k === 'consent' ? false : '' }), '', k);
});

test('URL do wa.me codifica o texto', () => {
  assert.equal(waUrl('a b\n&'), 'https://wa.me/5512991755545?text=a%20b%0A%26');
});
