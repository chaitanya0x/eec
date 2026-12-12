import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import type { IncomingMessage, ServerResponse } from 'node:http';
import path from 'node:path';

const IDEA_STAGES = [
  'Just an Idea',
  'Researching',
  'Planning',
  'Building an MVP',
  'Already Running a Business',
] as const;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_ALLOWED_REGEX = /^[+\d\s\-().]+$/;

function sendJson(res: ServerResponse, status: number, body: unknown) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(body));
}

async function readJsonBody(req: IncomingMessage): Promise<unknown> {
  const maybeReq = req as IncomingMessage & { body?: unknown };
  if (maybeReq.body !== undefined) {
    if (typeof maybeReq.body === 'string') {
      return maybeReq.body ? JSON.parse(maybeReq.body) : {};
    }
    return maybeReq.body;
  }

  const chunks: Buffer[] = [];
  let totalSize = 0;
  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    totalSize += buf.length;
    if (totalSize > 32768) {
      throw new Error('PAYLOAD_TOO_LARGE');
    }
    chunks.push(buf);
  }
  const raw = Buffer.concat(chunks).toString('utf-8');
  return raw ? JSON.parse(raw) : {};
}

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  if (req.method !== 'POST') {
    sendJson(res, 405, { success: false, error: 'Method not allowed.' });
    return;
  }

  try {
    const body = (await readJsonBody(req)) as Record<string, unknown>;
    const errors: Record<string, string> = {};

    const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const organization = typeof body.organization === 'string' ? body.organization.trim() : '';
    const idea = typeof body.idea === 'string' ? body.idea.trim() : '';
    const problemSolved = typeof body.problemSolved === 'string' ? body.problemSolved.trim() : '';
    const stage = typeof body.stage === 'string' ? body.stage.trim() : '';
    const consent = body.consent === true;

    if (fullName.length < 2 || fullName.length > 100) {
      errors.fullName = 'Please enter your full name (2 to 100 characters).';
    }
    if (!email || email.length > 120 || !EMAIL_REGEX.test(email)) {
      errors.email = 'Please enter a valid email address.';
    }
    const phoneDigits = phone.replace(/\D/g, '');
    if (!phone || phone.length > 24 || !PHONE_ALLOWED_REGEX.test(phone) || phoneDigits.length < 10 || phoneDigits.length > 15) {
      errors.phone = 'Please enter a valid phone number (10 to 15 digits).';
    }
    if (organization.length > 140) {
      errors.organization = 'College or organization name must be under 140 characters.';
    }
    if (idea.length < 20 || idea.length > 3000) {
      errors.idea = 'Please describe your idea in at least 20 characters (max 3000).';
    }
    if (problemSolved.length < 10 || problemSolved.length > 1500) {
      errors.problemSolved = 'Please describe the problem your idea solves (10 to 1500 characters).';
    }
    if (!IDEA_STAGES.includes(stage as (typeof IDEA_STAGES)[number])) {
      errors.stage = 'Please select the current stage of your idea.';
    }
    if (!consent) {
      errors.consent = 'Please confirm that you agree to be contacted by EEC regarding your submission.';
    }

    if (Object.keys(errors).length > 0) {
      sendJson(res, 400, {
        success: false,
        error: 'Please check the highlighted fields and try again.',
        fieldErrors: errors,
      });
      return;
    }

    const normalizedIdea = idea.toLowerCase().replace(/\s+/g, ' ');
    const fingerprint = crypto.createHash('sha256').update(`${email}::${normalizedIdea}`).digest('hex');
    const submittedAt = new Date().toISOString();
    const referenceId = `EEC-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;

    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (supabaseUrl && supabaseServiceKey) {
      const sbRes = await fetch(`${supabaseUrl.replace(/\/$/, '')}/rest/v1/idea_submissions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: supabaseServiceKey,
          Authorization: `Bearer ${supabaseServiceKey}`,
          Prefer: 'return=minimal',
        },
        body: JSON.stringify({
          reference_id: referenceId,
          fingerprint,
          full_name: fullName,
          email,
          phone,
          organization: organization || null,
          idea,
          problem_solved: problemSolved,
          stage,
          consent,
          submitted_at: submittedAt,
        }),
      });

      if (sbRes.status === 409) {
        sendJson(res, 409, {
          success: false,
          error: 'We have already received this exact idea submission from your email address.',
        });
        return;
      }

      if (!sbRes.ok) {
        sendJson(res, 500, {
          success: false,
          error: 'Unable to save your submission right now. Please try again in a moment.',
        });
        return;
      }
    } else {
      const storageFile = path.join('/tmp', 'eec-submissions.json');
      let existing: Array<{ fingerprint: string }> = [];
      try {
        const content = await fs.readFile(storageFile, 'utf-8');
        const parsed = JSON.parse(content);
        if (Array.isArray(parsed)) existing = parsed;
      } catch {
        existing = [];
      }

      if (existing.some((item) => item.fingerprint === fingerprint)) {
        sendJson(res, 409, {
          success: false,
          error: 'We have already received this exact idea submission from your email address.',
        });
        return;
      }

      existing.push({
        fingerprint,
        ...({
          id: crypto.randomUUID(),
          referenceId,
          fullName,
          email,
          phone,
          organization,
          idea,
          problemSolved,
          stage,
          consent,
          submittedAt,
        }),
      });
      await fs.writeFile(storageFile, JSON.stringify(existing, null, 2), 'utf-8');
    }

    sendJson(res, 201, {
      success: true,
      referenceId,
      submittedAt,
    });
  } catch (err) {
    if (err instanceof SyntaxError) {
      sendJson(res, 400, { success: false, error: 'Invalid JSON request body.' });
      return;
    }
    if (err instanceof Error && err.message === 'PAYLOAD_TOO_LARGE') {
      sendJson(res, 413, { success: false, error: 'Submission payload is too large.' });
      return;
    }
    sendJson(res, 500, {
      success: false,
      error: 'Unable to save your submission right now. Please try again in a moment.',
    });
  }
}
