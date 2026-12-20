/**
 * Local operator authentication for the Sovereign Stack AI API.
 *
 * This is a node-operator access control, NOT proof of decentralized
 * human identity. Do not treat this credential as an on-chain identity
 * or use it to confer human status in network governance.
 */
import { timingSafeEqual } from 'node:crypto';

export interface AuthenticatedOperator {
  participantId: string;
  participantAccount: string;
  assurance: 'local-operator-credential';
}

export function authenticateOperator(authorization: string | undefined):
  | { ok: true; operator: AuthenticatedOperator }
  | { ok: false; reason: string } {
  const expected = process.env.API_AUTH_TOKEN ?? '';
  const participantId = process.env.HUMAN_PARTICIPANT_ID ?? '';
  const participantAccount = process.env.HUMAN_SIGNUM_ACCOUNT_ID ?? '';

  if (expected.length < 32 || !participantId || !participantAccount) {
    return { ok: false, reason: 'Governance API authentication is not configured.' };
  }

  const supplied = authorization?.startsWith('Bearer ')
    ? authorization.slice(7)
    : '';

  const expectedBuffer = Buffer.from(expected, 'utf8');
  const suppliedBuffer = Buffer.from(supplied, 'utf8');
  if (expectedBuffer.length !== suppliedBuffer.length ||
      !timingSafeEqual(expectedBuffer, suppliedBuffer)) {
    return { ok: false, reason: 'Unauthorized.' };
  }

  return {
    ok: true,
    operator: {
      participantId,
      participantAccount,
      assurance: 'local-operator-credential',
    },
  };
}
