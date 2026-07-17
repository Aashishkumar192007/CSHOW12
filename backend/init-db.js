import sqlite3 from 'sqlite3';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.join(__dirname, 'creativeshowz.sqlite');

console.log(`[Database Initialization] Connecting to database at: ${dbPath}`);

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('[Database Initialization] Error opening SQLite database:', err.message);
    process.exit(1);
  }
  console.log('[Database Initialization] SQLite database opened successfully.');
});

db.serialize(() => {
  // Create Admins Table
  db.run(`
    CREATE TABLE IF NOT EXISTS admins (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      role TEXT NOT NULL
    )
  `);

  // Create Events Table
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

  // Create Registrations Table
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

  // Create Contacts Table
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

  // Seed Admins Table
  db.get(`SELECT COUNT(*) as count FROM admins`, (err, row) => {
    if (!err && row && row.count === 0) {
      console.log('[Database Initialization] Seeding authorized admin accounts...');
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
      console.log('[Database Initialization] Authorized admin accounts seeded.');
    }
  });

  // Check and Seed Events Table
  db.get(`SELECT COUNT(*) as count FROM events`, (err, row) => {
    if (err) {
      console.error('[Database Initialization] Error checking events table:', err.message);
      return;
    }

    if (row.count === 0) {
      console.log('[Database Initialization] Seeding initial event records...');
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

      for (const event of seedEvents) {
        stmt.run(
          event._id,
          event.title,
          event.coverImage,
          event.description,
          event.keyFactors,
          event.date,
          event.time,
          event.venue,
          event.speakers,
          event.bgClass,
          event.locations
        );
      }
      stmt.finalize();
      console.log('[Database Initialization] Seeded 3 event records into events table.');
    } else {
      console.log(`[Database Initialization] Events table already has ${row.count} records. No seeding required.`);
    }

    // Check and seed sample registrations if empty
    db.get(`SELECT COUNT(*) as count FROM registrations`, (err, regRow) => {
      if (!err && regRow && regRow.count === 0) {
        console.log('[Database Initialization] Seeding sample registration...');
        const sampleId = `G&C2026-INIT-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
        db.run(`
          INSERT INTO registrations (id, type, tier, stayOption, fullName, email, phone, company, designation, category, transactionId, notes, status, submittedAt)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `, [
          sampleId,
          'summit',
          'Till 31st July - ₹40,000 / $417',
          'with_stay',
          'Vikram Aditya Singhania',
          'vikram.singhania@royalweddings.in',
          '+91 98200 11223',
          'Royal Heritage Planners Pvt Ltd',
          'Managing Director',
          'Indian Luxury Wedding Planners',
          'SBI-UPI-892345678912',
          'Sample registration generated on initial DB creation.',
          'Verified',
          new Date().toLocaleString()
        ], () => {
          console.log('[Database Initialization] Sample registration created.');
          closeDatabase();
        });
      } else {
        closeDatabase();
      }
    });
  });
});

function closeDatabase() {
  db.close((err) => {
    if (err) {
      console.error('[Database Initialization] Error closing database:', err.message);
    } else {
      console.log('[Database Initialization] Initialization complete. Database closed safely.');
    }
  });
}
