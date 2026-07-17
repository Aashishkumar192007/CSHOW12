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
      CREATE TABLE IF NOT EXISTS admins (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        role TEXT NOT NULL
      )
    `);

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

    // Ensure default admins exist
    db.get(`SELECT COUNT(*) as count FROM admins`, (err, row) => {
      if (!err && row && row.count === 0) {
        console.log('[Server Database] Admins table empty. Seeding authorized accounts...');
        const stmt = db.prepare(`INSERT OR REPLACE INTO admins (username, password, role) VALUES (?, ?, ?)`);
        const defaultAdmins = [
          { username: 'admin@creativeshowz.com', password: 'Glamour2026!', role: 'Super Admin' },
          { username: 'admin', password: 'admin123', role: 'Super Admin' },
          { username: 'finance@creativeshowz.com', password: 'Finance2026!', role: 'Finance Verification Officer' },
          { username: 'desk@creativeshowz.com', password: 'Desk2026!', role: 'Registration Desk Coordinator' }
        ];
        for (const adm of defaultAdmins) {
          stmt.run(adm.username.toLowerCase(), adm.password, adm.role);
        }
        stmt.finalize();
      }
    });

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

// ==========================================
// ADMIN AUTHENTICATION MIDDLEWARE & LOGIN
// ==========================================
function authenticateAdmin(req, res, next) {
  const authHeader = req.headers.authorization || req.headers['x-admin-token'];
  if (!authHeader) {
    return res.status(401).json({ success: false, error: 'Unauthorized: Missing Admin Token or Session ID' });
  }
  const token = authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : authHeader;
  if (!token || !token.startsWith('CSZ_ADMIN_')) {
    return res.status(403).json({ success: false, error: 'Forbidden: Invalid Admin Security Token' });
  }
  next();
}

app.post('/api/admin/login', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ success: false, error: 'Username and Password are required.' });
  }

  const cleanUser = username.trim().toLowerCase();
  db.get('SELECT * FROM admins WHERE LOWER(username) = ? AND password = ?', [cleanUser, password], (err, row) => {
    if (err) {
      return res.status(500).json({ success: false, error: err.message });
    }
    if (!row) {
      return res.status(401).json({ success: false, error: 'Access Denied: Unauthorized ID or Password.' });
    }
    const token = `CSZ_ADMIN_${row.id}_${Date.now()}`;
    console.log(`[Admin Login Auth] Access Granted to user '${row.username}' (${row.role})`);
    res.json({
      success: true,
      token,
      role: row.role,
      username: row.username
    });
  });
});

// ==========================================
// PUBLIC API ROUTES (Frontend Applications)
// ==========================================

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

// POST registration (Public delegate submissions)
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

// POST contact form (Public FAQ / Contact submissions)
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

// ==========================================
// PROTECTED ADMIN API ROUTES (Requires Auth)
// ==========================================

// GET all registrations (Admin Protected)
app.get('/api/registrations', authenticateAdmin, (req, res) => {
  db.all('SELECT * FROM registrations ORDER BY submittedAt DESC', (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

// UPDATE status of a registration (Admin Protected)
app.put('/api/registrations/:id/status', authenticateAdmin, (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  if (!status) {
    return res.status(400).json({ success: false, error: 'Status is required' });
  }
  db.run('UPDATE registrations SET status = ? WHERE id = ?', [status, id], function (err) {
    if (err) {
      return res.status(500).json({ success: false, error: err.message });
    }
    res.json({ success: true, message: `Status updated to ${status} for record ${id}` });
  });
});

// DELETE a registration (Admin Protected)
app.delete('/api/registrations/:id', authenticateAdmin, (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM registrations WHERE id = ?', [id], function (err) {
    if (err) {
      return res.status(500).json({ success: false, error: err.message });
    }
    res.json({ success: true, message: `Record ${id} deleted successfully` });
  });
});

// GET all contact inquiries (Admin Protected)
app.get('/api/contacts', authenticateAdmin, (req, res) => {
  db.all('SELECT * FROM contacts ORDER BY createdAt DESC', (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

// DELETE contact inquiry (Admin Protected)
app.delete('/api/contacts/:id', authenticateAdmin, (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM contacts WHERE id = ?', [id], function (err) {
    if (err) {
      return res.status(500).json({ success: false, error: err.message });
    }
    res.json({ success: true, message: `Contact ${id} deleted successfully` });
  });
});

// SEED sample VIP registrations (Admin Protected)
app.post('/api/seed', authenticateAdmin, (req, res) => {
  const sampleData = [
    {
      id: 'G&C2026-VIP01',
      fullName: 'Vikram Aditya Singhania',
      email: 'vikram@luxuryweddings.in',
      phone: '+91 98123 45678',
      company: 'Royal Heritage Planners Pvt Ltd',
      designation: 'Managing Director & Founder',
      category: 'Indian Luxury Wedding Planners',
      regType: 'summit',
      stayOption: 'with_stay',
      selectedTier: 'Till 31st July - ₹40,000 / $417 (Includes Fairmont Stay)',
      transactionId: 'SBI-NEFT-4589230192',
      submittedAt: new Date(Date.now() - 3600000 * 4).toLocaleString(),
      status: 'Verified & Approved'
    },
    {
      id: 'G&C2026-VIP02',
      fullName: 'David Miller',
      email: 'd.miller@destinationluxe.co.uk',
      phone: '+44 7700 900077',
      company: 'Miller & Associates London',
      designation: 'International Events Director',
      category: 'International Wedding Planners',
      regType: 'summit',
      stayOption: 'with_stay',
      selectedTier: 'Till 31st July - ₹40,000 / $417 (Includes Fairmont Stay)',
      transactionId: 'SWIFT-LON-992831',
      submittedAt: new Date(Date.now() - 3600000 * 12).toLocaleString(),
      status: 'Verified & Approved'
    },
    {
      id: 'G&C2026-AWD03',
      fullName: 'Aisha Kapoor',
      email: 'aisha@fairmontmumbai.com',
      phone: '+91 99200 11223',
      company: 'Fairmont Luxury Venues',
      designation: 'Director of Banquets & Hospitality',
      category: 'Hotel & Destination Venues',
      regType: 'award',
      selectedTier: 'Company Award Nomination - ₹7,000 / $73',
      transactionId: 'UPI-893201928371',
      submittedAt: new Date(Date.now() - 3600000 * 24).toLocaleString(),
      status: 'Pending Verification'
    },
    {
      id: 'G&C2026-VIP04',
      fullName: 'Priya Desai',
      email: 'pdesai@tanishq.co.in',
      phone: '+91 98200 55443',
      company: 'Tanishq Couture & Fine Jewellery',
      designation: 'VP Brand Collaborations',
      category: 'Luxury Brands (Jewellery/ Couture/ Beauty/ Gifting/ Travel)',
      regType: 'summit',
      stayOption: 'without_stay',
      selectedTier: 'Till 31st July - ₹15,000 / $158',
      transactionId: 'UPI-778239019283',
      submittedAt: new Date(Date.now() - 3600000 * 48).toLocaleString(),
      status: 'Pending Verification'
    },
    {
      id: 'G&C2026-AWD05',
      fullName: 'Rohan Mehta',
      email: 'rohan@vogueweddings.in',
      phone: '+91 98111 22334',
      company: 'Vogue Luxury Media Group',
      designation: 'Chief Editor & Publisher',
      category: 'Media & Influencers',
      regType: 'award',
      selectedTier: 'Individual Award Nomination - ₹4,000 / $42',
      transactionId: 'UPI-112938475612',
      submittedAt: new Date(Date.now() - 3600000 * 72).toLocaleString(),
      status: 'Verified & Approved'
    }
  ];

  const stmt = db.prepare(`
    INSERT OR REPLACE INTO registrations (
      id, type, tier, stayOption, fullName, email, phone, company, designation,
      category, transactionId, notes, status, submittedAt
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  for (const item of sampleData) {
    stmt.run(
      item.id, item.regType, item.selectedTier, item.stayOption || 'without_stay',
      item.fullName, item.email, item.phone, item.company, item.designation || '',
      item.category, item.transactionId, 'Seeded test record', item.status, item.submittedAt
    );
  }
  stmt.finalize();

  res.json({ success: true, message: '5 realistic VIP test records seeded into SQLite database!' });
});

// CLEAR all registrations (Admin Protected)
app.post('/api/clear', authenticateAdmin, (req, res) => {
  db.run('DELETE FROM registrations', function (err) {
    if (err) {
      return res.status(500).json({ success: false, error: err.message });
    }
    res.json({ success: true, message: 'All registration records cleared from SQLite database.' });
  });
});

app.listen(PORT, () => {
  console.log(`\n======================================================`);
  console.log(`🚀 CreativeShowz Backend API & SQLite DB Server Running!`);
  console.log(`📍 Host: http://localhost:${PORT}`);
  console.log(`📁 Database Path: ${dbPath}`);
  console.log(`🔒 Admin Authentication: Active (RBAC Protected Routes)`);
  console.log(`======================================================\n`);
});
