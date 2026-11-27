import express from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { INITIAL_DB_STATE } from './seedData.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT_DIR, 'data');
const DB_PATH = path.join(DATA_DIR, 'club-db.json');
const UPLOADS_DIR = path.join(DATA_DIR, 'uploads');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const PORT = Number(process.env.PORT) || 3001;

const app = express();
app.use(express.json({ limit: '8mb' }));

let writeQueue = Promise.resolve();

async function ensureStorageReady() {
  await fs.mkdir(UPLOADS_DIR, { recursive: true });
  try {
    await fs.access(DB_PATH);
  } catch {
    await fs.writeFile(DB_PATH, JSON.stringify(INITIAL_DB_STATE, null, 2), 'utf8');
  }
}

async function readDb() {
  await ensureStorageReady();
  const raw = await fs.readFile(DB_PATH, 'utf8');
  return JSON.parse(raw);
}

function mutateDb(mutator) {
  const task = writeQueue.then(async () => {
    const db = await readDb();
    const result = await mutator(db);
    const tmpPath = `${DB_PATH}.tmp`;
    await fs.writeFile(tmpPath, JSON.stringify(db, null, 2), 'utf8');
    await fs.rename(tmpPath, DB_PATH);
    return { db, result };
  });
  writeQueue = task.catch(() => {});
  return task;
}

async function saveImageDataUrl(imageDataUrl) {
  if (!imageDataUrl || typeof imageDataUrl !== 'string') return undefined;
  const match = imageDataUrl.match(/^data:image\/(png|jpeg|jpg|webp);base64,([A-Za-z0-9+/=]+)$/);
  if (!match) {
    throw new Error('Unsupported image format. Please use PNG, JPEG, or WebP.');
  }

  const ext = match[1] === 'jpeg' ? 'jpg' : match[1];
  const buffer = Buffer.from(match[2], 'base64');
  if (buffer.byteLength > 4 * 1024 * 1024) {
    throw new Error('Image is too large (max 4 MB).');
  }

  const filename = `quest-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  await fs.mkdir(UPLOADS_DIR, { recursive: true });
  await fs.writeFile(path.join(UPLOADS_DIR, filename), buffer);
  return `/uploads/${filename}`;
}

app.use('/uploads', express.static(UPLOADS_DIR));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, dbFile: 'data/club-db.json' });
});

app.get('/api/board', async (_req, res) => {
  try {
    const db = await readDb();
    res.json(db);
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to load club board' });
  }
});

app.post('/api/events/:eventId/rsvp', async (req, res) => {
  const { eventId } = req.params;
  const name = String(req.body?.name || '').trim();
  if (!name) {
    res.status(400).json({ error: 'Name is required' });
    return;
  }

  try {
    const { db } = await mutateDb((state) => {
      const ev = state.events.find((e) => e.id === eventId);
      if (!ev) throw new Error('Event not found');
      const exists = ev.attendees.some((a) => a.toLowerCase() === name.toLowerCase());
      ev.attendees = exists
        ? ev.attendees.filter((a) => a.toLowerCase() !== name.toLowerCase())
        : [...ev.attendees, name];
    });
    res.json(db);
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
});

app.post('/api/events/:eventId/notes', async (req, res) => {
  const { eventId } = req.params;
  const author = String(req.body?.author || 'Seneca Student').trim();
  const program = String(req.body?.program || 'Newnham').trim();
  const note = String(req.body?.note || '').trim();

  if (!note) {
    res.status(400).json({ error: 'Buddy note cannot be empty' });
    return;
  }

  try {
    const { db } = await mutateDb((state) => {
      const ev = state.events.find((e) => e.id === eventId);
      if (!ev) throw new Error('Event not found');
      ev.buddyNotes.push({
        id: `bn-${Date.now()}`,
        author,
        program,
        note,
        waves: 1,
      });
    });
    res.json(db);
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
});

app.post('/api/events/:eventId/notes/:noteId/wave', async (req, res) => {
  const { eventId, noteId } = req.params;
  try {
    const { db } = await mutateDb((state) => {
      const ev = state.events.find((e) => e.id === eventId);
      const bn = ev?.buddyNotes.find((n) => n.id === noteId);
      if (!bn) throw new Error('Buddy note not found');
      bn.waves += 1;
    });
    res.json(db);
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
});

app.post('/api/challenges/:challengeId/entries', async (req, res) => {
  const { challengeId } = req.params;
  const author = String(req.body?.author || 'Seneca Student').trim();
  const program = String(req.body?.program || 'Seneca').trim();
  const submission = String(req.body?.submission || '').trim();
  const imageDataUrl = req.body?.imageDataUrl;

  if (!submission && !imageDataUrl) {
    res.status(400).json({ error: 'Please include a caption or a photo.' });
    return;
  }

  try {
    const imageUrl = await saveImageDataUrl(imageDataUrl);
    const { db } = await mutateDb((state) => {
      const ch = state.challenges.find((c) => c.id === challengeId);
      if (!ch) throw new Error('Challenge not found');
      ch.entries.push({
        id: `ce-${Date.now()}`,
        author,
        program,
        submission: submission || 'Photo submission',
        imageUrl,
        votes: 1,
        createdAt: 'Just now',
      });
    });
    res.json(db);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.post('/api/challenges/:challengeId/entries/:entryId/vote', async (req, res) => {
  const { challengeId, entryId } = req.params;
  try {
    const { db } = await mutateDb((state) => {
      const ch = state.challenges.find((c) => c.id === challengeId);
      const entry = ch?.entries.find((e) => e.id === entryId);
      if (!entry) throw new Error('Entry not found');
      entry.votes += 1;
    });
    res.json(db);
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
});

app.post('/api/questions', async (req, res) => {
  const author = String(req.body?.author || 'Seneca Student').trim();
  const question = String(req.body?.question || '').trim();

  if (!question) {
    res.status(400).json({ error: 'Question cannot be empty' });
    return;
  }

  const { db } = await mutateDb((state) => {
    state.questions.unshift({
      id: `q-${Date.now()}`,
      author,
      question,
      askedAt: 'Just now',
    });
  });
  res.json(db);
});

app.post('/api/questions/:questionId/answer', async (req, res) => {
  const { questionId } = req.params;
  const answer = String(req.body?.answer || '').trim();
  if (!answer) {
    res.status(400).json({ error: 'Reply cannot be empty' });
    return;
  }

  try {
    const { db } = await mutateDb((state) => {
      const q = state.questions.find((item) => item.id === questionId);
      if (!q) throw new Error('Question not found');
      q.answer = answer;
    });
    res.json(db);
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
});

// Serve production Vite build if available
try {
  await fs.access(DIST_DIR);
  app.use(express.static(DIST_DIR));
  app.get('/{*splat}', (_req, res) => {
    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
} catch {
  // Dev mode uses Vite dev server on :5173 proxying /api and /uploads here
}

await ensureStorageReady();
app.listen(PORT, () => {
  console.log(`Silly Goose Club server running at http://localhost:${PORT}`);
  console.log(`Live database file: ${DB_PATH}`);
});
