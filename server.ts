import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import dotenv from 'dotenv';
import express from 'express';
import type { Request, Response } from 'express';

dotenv.config();

const IDEA_STAGES = [
  'Just an Idea',
  'Researching',
  'Planning',
  'Building an MVP',
  'Already Running a Business',
] as const;

type IdeaStage = (typeof IDEA_STAGES)[number];

interface IdeaSubmissionRecord {
  id: string;
  referenceId: string;
  fingerprint: string;
  fullName: string;
  email: string;
  phone: string;
  organization: string;
  idea: string;
  problemSolved: string;
  stage: IdeaStage;
  consent: true;
  submittedAt: string;
}

interface ValidationResult {
  ok: boolean;
  errors?: Record<string, string>;
  data?: {
    fullName: string;
    email: string;
    phone: string;
    organization: string;
    idea: string;
    problemSolved: string;
    stage: IdeaStage;
    consent: true;
  };
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_ALLOWED_REGEX = /^[+\d\s\-().]+$/;

function validateIdeaPayload(body: unknown): ValidationResult {
  if (!body || typeof body !== 'object') {
    return { ok: false, errors: { form: 'Invalid submission payload.' } };
  }

  const raw = body as Record<string, unknown>;
  const errors: Record<string, string> = {};

  const fullName = typeof raw.fullName === 'string' ? raw.fullName.trim() : '';
  const email = typeof raw.email === 'string' ? raw.email.trim().toLowerCase() : '';
  const phone = typeof raw.phone === 'string' ? raw.phone.trim() : '';
  const organization = typeof raw.organization === 'string' ? raw.organization.trim() : '';
  const idea = typeof raw.idea === 'string' ? raw.idea.trim() : '';
  const problemSolved = typeof raw.problemSolved === 'string' ? raw.problemSolved.trim() : '';
  const stage = typeof raw.stage === 'string' ? raw.stage.trim() : '';
  const consent = raw.consent === true;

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

  if (!IDEA_STAGES.includes(stage as IdeaStage)) {
    errors.stage = 'Please select the current stage of your idea.';
  }

  if (!consent) {
    errors.consent = 'Please confirm that you agree to be contacted by EEC regarding your submission.';
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: {
      fullName,
      email,
      phone,
      organization,
      idea,
      problemSolved,
      stage: stage as IdeaStage,
      consent: true,
    },
  };
}

const STORAGE_DIR = process.env.VERCEL
  ? path.join('/tmp', 'eec-data')
  : path.join(process.cwd(), 'data');
const STORAGE_FILE = path.join(STORAGE_DIR, 'submissions.json');

let writeChain: Promise<void> = Promise.resolve();

async function readSubmissions(): Promise<IdeaSubmissionRecord[]> {
  try {
    const content = await fs.readFile(STORAGE_FILE, 'utf-8');
    const parsed = JSON.parse(content);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    const code = (err as NodeJS.ErrnoException).code;
    if (code === 'ENOENT') {
      return [];
    }
    throw err;
  }
}

async function saveSubmission(record: IdeaSubmissionRecord): Promise<{ duplicate: boolean }> {
  let result = { duplicate: false };

  const task = writeChain.then(async () => {
    await fs.mkdir(STORAGE_DIR, { recursive: true });
    const existing = await readSubmissions();

    const isDuplicate = existing.some((item) => item.fingerprint === record.fingerprint);
    if (isDuplicate) {
      result = { duplicate: true };
      return;
    }

    const updated = [...existing, record];
    const tmpFile = `${STORAGE_FILE}.${crypto.randomUUID()}.tmp`;
    await fs.writeFile(tmpFile, JSON.stringify(updated, null, 2), 'utf-8');
    await fs.rename(tmpFile, STORAGE_FILE);
  });

  writeChain = task.catch(() => undefined);
  await task;
  return result;
}

async function forwardToSupabaseIfConfigured(record: IdeaSubmissionRecord): Promise<void> {
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !supabaseServiceKey) return;

  const response = await fetch(`${supabaseUrl.replace(/\/$/, '')}/rest/v1/idea_submissions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: supabaseServiceKey,
      Authorization: `Bearer ${supabaseServiceKey}`,
      Prefer: 'return=minimal',
    },
    body: JSON.stringify({
      reference_id: record.referenceId,
      fingerprint: record.fingerprint,
      full_name: record.fullName,
      email: record.email,
      phone: record.phone,
      organization: record.organization || null,
      idea: record.idea,
      problem_solved: record.problemSolved,
      stage: record.stage,
      consent: record.consent,
      submitted_at: record.submittedAt,
    }),
  });

  if (response.status === 409) {
    throw new Error('DUPLICATE_SUBMISSION');
  }
  if (!response.ok) {
    throw new Error(`Supabase storage error (${response.status})`);
  }
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  app.disable('x-powered-by');
  app.use(express.json({ limit: '32kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok' });
  });

  app.post('/api/ideas', async (req: Request, res: Response) => {
    try {
      const validation = validateIdeaPayload(req.body);
      if (!validation.ok || !validation.data) {
        res.status(400).json({
          success: false,
          error: 'Please check the highlighted fields and try again.',
          fieldErrors: validation.errors,
        });
        return;
      }

      const payload = validation.data;
      const normalizedIdea = payload.idea.toLowerCase().replace(/\s+/g, ' ');
      const fingerprint = crypto
        .createHash('sha256')
        .update(`${payload.email}::${normalizedIdea}`)
        .digest('hex');

      const submittedAt = new Date().toISOString();
      const referenceId = `EEC-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;

      const record: IdeaSubmissionRecord = {
        id: crypto.randomUUID(),
        referenceId,
        fingerprint,
        ...payload,
        submittedAt,
      };

      const { duplicate } = await saveSubmission(record);
      if (duplicate) {
        res.status(409).json({
          success: false,
          error: 'We have already received this exact idea submission from your email address.',
        });
        return;
      }

      await forwardToSupabaseIfConfigured(record);

      res.status(201).json({
        success: true,
        referenceId,
        submittedAt,
      });
    } catch (err) {
      if (err instanceof Error && err.message === 'DUPLICATE_SUBMISSION') {
        res.status(409).json({
          success: false,
          error: 'We have already received this exact idea submission from your email address.',
        });
        return;
      }
      console.error('Failed to process idea submission:', err);
      res.status(500).json({
        success: false,
        error: 'Unable to save your submission right now. Please try again in a moment.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir, { index: false }));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Eluru Entrepreneur Club server running on http://localhost:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Fatal server startup error:', err);
  process.exit(1);
});
