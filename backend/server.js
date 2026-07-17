import express from 'express';
import cors from 'cors';
import sqlite3 from 'sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;
const dbPath = path.join(__dirname, 'creativeshowz.sqlite');

app.use(cors());
app.use(express.json());

// Open Database Connection
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('[Server Database Error] Could not connect to database:', err.message);
  } else {
    console.log(`[Server Database] Connected to SQLite database at: ${dbPath}`);
    // Auto-initialize schema if needed (`CREATE THE DB IF NEEDED`)
    initSchema();
  }
});

function initSchema() {
  db.serialize(() => {
    db.run(`
      CREATE TABLE IF NOT EXISTS events (
        _id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        coverImage TEXT,
        description TEXT,
        keyFactors TEXT,
        date TEXT,
        time TEXT,
        venue TEXT,
        speakers TEXT,
        bgClass TEXT,
        locations TEXT
      )
    `);

    db.run(`
      CREATE TABLE IF NOT EXISTS registrations (
        id TEXT PRIMARY KEY,
        type TEXT,
        tier TEXT,
        stayOption TEXT,
        fullName TEXT NOT NULL,
        email TEXT NOT NULL,
        phone TEXT NOT NULL,
        company TEXT,
        designation TEXT,
        category TEXT,
        transactionId TEXT,
        notes TEXT,
        status TEXT DEFAULT 'Pending Verification',
        submittedAt TEXT,
        eventCategory TEXT,
        ticketType TEXT,
        attendees INTEGER DEFAULT 1,
        comments TEXT
      )
    `);

    db.run(`
      CREATE TABLE IF NOT EXISTS contacts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        first_name TEXT,
        email TEXT NOT NULL,
        phone TEXT,
        subject TEXT,
        comments TEXT NOT NULL,
        createdAt TEXT
      )
    `);

    // Ensure initial seed exists if table is empty
    db.get(`SELECT COUNT(*) as count FROM events`, (err, row) => {
      if (!err && row && row.count === 0) {
        console.log('[Server Database] Events table empty. Seeding initial events...');
        const stmt = db.prepare(`
          INSERT OR REPLACE INTO events (_id, title, coverImage, description, keyFactors, date, time, venue, speakers, bgClass, locations)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `);

        const seedEvents = [
          {
            _id: 'mumbai-before-the-vows-2026',
            title: 'Mumbai - Before The Vows',
            coverImage: '/images/EventSchedule/event.png.jpeg',
            description: 'At Creativeshowz, Before The Vows is designed to create meaningful conversations around relationships, communication, emotional understanding, and premarital counseling.',
            keyFactors: JSON.stringify([
              'Relationship Communication & Alignment',
              'Financial Planning Before Marriage',
              'Emotional Intelligence & Conflict Resolution',
              'Interactive Q&A with Certified Counselors'
            ]),
            date: '30 May 2026',
            time: '11:00 AM - 12:15 PM',
            venue: 'The Taj Mahal Palace, Mumbai',
            speakers: JSON.stringify([
              { name: 'Dr. Neha Sharma', role: 'Relationship Psychologist', image: '/testi-logo.png' },
              { name: 'Rohan & Anjali Mehta', role: 'Guest Keynote Speakers', image: '/testi-logo.png' }
            ]),
            bgClass: 'bg-theme',
            locations: JSON.stringify(['Mumbai', 'The Taj Mahal Palace'])
          },
          {
            _id: 'hyderabad-before-the-vows-2026',
            title: 'Hyderabad - Before The Vows',
            coverImage: '/images/EventSchedule/event1.png.jpeg',
            description: 'An exclusive conversation forum designed for modern couples around communication, relationship dynamics, and premarital guidance.',
            keyFactors: JSON.stringify([
              'Building Strong Foundations for Modern Marriage',
              'Understanding Family & Cultural Expectations',
              'Stress Management during Wedding Planning',
              'Expert Panel Discussion'
            ]),
            date: '10 June 2026',
            time: '11:00 AM - 12:15 PM',
            venue: 'Taj Falaknuma Palace, Hyderabad',
            speakers: JSON.stringify([
              { name: 'Aashish Kumar', role: 'Lead Host & Facilitator', image: '/testi-logo.png' },
              { name: 'Priya Nair', role: 'Wellness & Relationship Coach', image: '/testi-logo.png' }
            ]),
            bgClass: 'bg-theme1',
            locations: JSON.stringify(['Hyderabad', 'Taj Falaknuma Palace'])
          },
          {
            _id: 'gandc-2026',
            title: 'Glamour & Connections 2.0 - International Wedding Summit',
            coverImage: '/images/summit_poster.jpg',
            description: 'The most prestigious gathering of global wedding leaders, luxury planners, hospitality icons, and award nominees in the Indian Luxury Wedding ecosystem.',
            keyFactors: JSON.stringify([
              'International Luxury Wedding Trends 2026-2027',
              'Destination Wedding Hospitality Leadership',
              'Excellence Awards Gala & Networking Lounge',
              'Visionary Masterclasses by Global Tastemakers'
            ]),
            date: '7 September 2026',
            time: '09:30 AM - 08:00 PM',
            venue: 'Fairmont, Mumbai',
            speakers: JSON.stringify([
              { name: 'Vikram Aditya Singhania', role: 'Managing Director, Royal Heritage Planners', image: '/testi-logo.png' },
              { name: 'Elena Rostova', role: 'International Celebrity Wedding Designer', image: '/testi-logo.png' }
            ]),
            bgClass: 'bg-theme',
            locations: JSON.stringify(['Mumbai', 'Fairmont Hotel'])
          }
        ];

        for (const ev of seedEvents) {
          stmt.run(ev._id, ev.title, ev.coverImage, ev.description, ev.keyFactors, ev.date, ev.time, ev.venue, ev.speakers, ev.bgClass, ev.locations);
        }
        stmt.finalize();
      }
    });
  });
}

// API Routes

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    database: 'connected',
    timestamp: new Date().toISOString()
  });
});

// GET all events
app.get('/api/allevents', (req, res) => {
  db.all('SELECT * FROM events', (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    const events = rows.map(row => ({
      ...row,
      keyFactors: row.keyFactors ? JSON.parse(row.keyFactors) : [],
      speakers: row.speakers ? JSON.parse(row.speakers) : [],
      locations: row.locations ? JSON.parse(row.locations) : []
    }));
    res.json(events);
  });
});

// GET single event by ID
app.get('/api/showevents/:id', (req, res) => {
  const eventId = req.params.id;
  db.get('SELECT * FROM events WHERE _id = ?', [eventId], (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!row) {
      return res.status(404).json({ error: 'Event not found' });
    }
    const event = {
      ...row,
      keyFactors: row.keyFactors ? JSON.parse(row.keyFactors) : [],
      speakers: row.speakers ? JSON.parse(row.speakers) : [],
      locations: row.locations ? JSON.parse(row.locations) : []
    };
    res.json(event);
  });
});

// POST registration
app.post('/api/register', (req, res) => {
  const data = req.body;
  const regId = data.id || `CSZ-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
  const submittedAt = data.submittedAt || new Date().toLocaleString();

  const query = `
    INSERT OR REPLACE INTO registrations (
      id, type, tier, stayOption, fullName, email, phone, company, designation,
      category, transactionId, notes, status, submittedAt, eventCategory,
      ticketType, attendees, comments
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const params = [
    regId,
    data.type || data.regType || 'general',
    data.tier || data.selectedTier || '',
    data.stayOption || 'without_stay',
    data.fullName || data.name || 'Anonymous Delegate',
    data.email || '',
    data.phone || '',
    data.company || '',
    data.designation || '',
    data.category || '',
    data.transactionId || '',
    data.notes || '',
    data.status || 'Pending Verification',
    submittedAt,
    data.eventCategory || '',
    data.ticketType || '',
    data.attendees || 1,
    data.comments || ''
  ];

  db.run(query, params, function (err) {
    if (err) {
      console.error('[POST /api/register Error]:', err.message);
      return res.status(500).json({ success: false, error: err.message });
    }
    console.log(`[Database] Registration logged with ID: ${regId}`);
    res.status(201).json({
      success: true,
      message: 'Registration confirmed and saved to SQLite database!',
      ticketId: regId
    });
  });
});

// GET all registrations
app.get('/api/registrations', (req, res) => {
  db.all('SELECT * FROM registrations ORDER BY submittedAt DESC', (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

// POST contact form
app.post('/api/contact', (req, res) => {
  const { first_name, full_name, email, phone, subject, comments } = req.body;
  const nameToSave = first_name || full_name || 'Visitor';
  const createdAt = new Date().toISOString();

  const query = `
    INSERT INTO contacts (first_name, email, phone, subject, comments, createdAt)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.run(query, [nameToSave, email || '', phone || '', subject || 'General Inquiry', comments || '', createdAt], function (err) {
    if (err) {
      console.error('[POST /api/contact Error]:', err.message);
      return res.status(500).json({ success: false, error: err.message });
    }
    console.log(`[Database] Contact inquiry received from: ${nameToSave} (${email})`);
    res.status(201).json({
      success: true,
      message: 'Your message has been saved into our SQLite database!'
    });
  });
});

// GET all contact inquiries
app.get('/api/contacts', (req, res) => {
  db.all('SELECT * FROM contacts ORDER BY createdAt DESC', (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

app.listen(PORT, () => {
  console.log(`\n======================================================`);
  console.log(`🚀 CreativeShowz Backend API & SQLite DB Server Running!`);
  console.log(`📍 Host: http://localhost:${PORT}`);
  console.log(`📁 Database Path: ${dbPath}`);
  console.log(`======================================================\n`);
});
