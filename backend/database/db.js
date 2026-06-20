const Database = require('better-sqlite3');
const path = require('path');

// Chemin vers la base de données (à la racine de cv_site)
const dbPath = path.join(__dirname, '..', '..', 'cv.db');
console.log('📁 Base de donnees:', dbPath);

// Créer la connexion
const db = new Database(dbPath);
db.pragma('foreign_keys = ON');

// Créer les tables
db.exec(`
  CREATE TABLE IF NOT EXISTS cv_data (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name TEXT NOT NULL,
    title TEXT,
    contact TEXT,
    languages TEXT,
    expertise TEXT,
    experience TEXT,
    projects TEXT,
    education TEXT,
    skills TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

db.exec(`
  CREATE TABLE IF NOT EXISTS cv_versions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    version INTEGER NOT NULL,
    cv_data_id INTEGER NOT NULL,
    pdf_url TEXT,
    changelog TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (cv_data_id) REFERENCES cv_data(id)
  )
`);

db.exec(`
  CREATE TABLE IF NOT EXISTS admin (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    api_key TEXT UNIQUE NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// Insérer une clé API par défaut
const adminCount = db.prepare('SELECT COUNT(*) as count FROM admin').get();
if (adminCount.count === 0) {
  db.prepare(`INSERT INTO admin (api_key) VALUES ('cv-admin-secret-key-2024')`).run();
  console.log('✅ Clé API créée: cv-admin-secret-key-2024');
}

console.log('✅ Base SQLite prête');

// Exporter la connexion directement avec les méthodes
module.exports = db;
