import test from 'node:test';
import assert from 'node:assert/strict';
import { authenticateOperator } from './security.js';

const original = {
  token: process.env.API_AUTH_TOKEN,
  participant: process.env.HUMAN_PARTICIPANT_ID,
  account: process.env.HUMAN_SIGNUM_ACCOUNT_ID,
};

test('governance authentication fails closed when configuration is absent', () => {
  delete process.env.API_AUTH_TOKEN;
  delete process.env.HUMAN_PARTICIPANT_ID;
  delete process.env.HUMAN_SIGNUM_ACCOUNT_ID;
  const result = authenticateOperator('Bearer anything');
  assert.equal(result.ok, false);
});

test('governance authentication rejects a missing or incorrect bearer token', () => {
  process.env.API_AUTH_TOKEN = 'a'.repeat(64);
  process.env.HUMAN_PARTICIPANT_ID = 'operator-1';
  process.env.HUMAN_SIGNUM_ACCOUNT_ID = '123456789';
  assert.equal(authenticateOperator(undefined).ok, false);
  assert.equal(authenticateOperator('Bearer wrong').ok, false);
});

test('governance authentication returns only server-configured identity', () => {
  process.env.API_AUTH_TOKEN = 'b'.repeat(64);
  process.env.HUMAN_PARTICIPANT_ID = 'configured-operator';
  process.env.HUMAN_SIGNUM_ACCOUNT_ID = '987654321';
  const result = authenticateOperator(`Bearer ${'b'.repeat(64)}`);
  assert.equal(result.ok, true);
  if (result.ok) {
    assert.equal(result.operator.participantId, 'configured-operator');
    assert.equal(result.operator.participantAccount, '987654321');
    assert.equal(result.operator.assurance, 'local-operator-credential');
  }
});

test('restore process environment', () => {
  if (original.token === undefined) delete process.env.API_AUTH_TOKEN;
  else process.env.API_AUTH_TOKEN = original.token;
  if (original.participant === undefined) delete process.env.HUMAN_PARTICIPANT_ID;
  else process.env.HUMAN_PARTICIPANT_ID = original.participant;
  if (original.account === undefined) delete process.env.HUMAN_SIGNUM_ACCOUNT_ID;
  else process.env.HUMAN_SIGNUM_ACCOUNT_ID = original.account;
});
