const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');
require('dotenv').config();

const db = require('./database/db');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(express.static('../frontend'));

// Helper pour wrapper les calls SQL en Promise
function query(sql, params = []) {
  return new Promise((resolve, reject) => {
    try {
      const stmt = db.prepare(sql);
      const rows = stmt.all(params);
      resolve(rows);
    } catch (err) {
      reject(err);
    }
  });
}

function get(sql, params = []) {
  return new Promise((resolve, reject) => {
    try {
      const stmt = db.prepare(sql);
      const row = stmt.get(params);
      resolve(row);
    } catch (err) {
      reject(err);
    }
  });
}

function run(sql, params = []) {
  return new Promise((resolve, reject) => {
    try {
      const stmt = db.prepare(sql);
      const result = stmt.run(params);
      resolve({ lastID: result.lastInsertRowid, changes: result.changes });
    } catch (err) {
      reject(err);
    }
  });
}

// API Health
app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'API CV Auto-Update fonctionne!' });
});

// GET /api/cv/latest
app.get('/api/cv/latest', async (req, res) => {
  try {
    const cv = await get(`
      SELECT * FROM cv_data 
      ORDER BY updated_at DESC 
      LIMIT 1
    `);
    
    if (!cv) {
      return res.status(404).json({ success: false, message: 'Aucun CV trouvé' });
    }
    
    // Parser les champs JSON
    if (cv.contact) cv.contact = JSON.parse(cv.contact);
    if (cv.languages) cv.languages = JSON.parse(cv.languages);
    if (cv.expertise) cv.expertise = JSON.parse(cv.expertise);
    if (cv.experience) cv.experience = JSON.parse(cv.experience);
    if (cv.projects) cv.projects = JSON.parse(cv.projects);
    if (cv.education) cv.education = JSON.parse(cv.education);
    if (cv.skills) cv.skills = JSON.parse(cv.skills);
    
    res.json({ success: true, data: cv });
  } catch (error) {
    console.error('Erreur:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET /api/cv/versions
app.get('/api/cv/versions', async (req, res) => {
  try {
    const versions = await query(`
      SELECT v.id, v.version, v.pdf_url, v.changelog, v.created_at,
             c.full_name, c.title
      FROM cv_versions v
      JOIN cv_data c ON v.cv_data_id = c.id
      ORDER BY v.version DESC
    `);
    res.json({ success: true, data: versions });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Middleware vérification clé API
async function verifyApiKey(req, res, next) {
  const apiKey = req.headers['x-api-key'];
  if (!apiKey) {
    return res.status(401).json({ success: false, message: 'Clé API manquante' });
  }
  
  try {
    const admin = await get('SELECT * FROM admin WHERE api_key = ?', [apiKey]);
    if (!admin) {
      return res.status(403).json({ success: false, message: 'Clé API invalide' });
    }
    next();
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

// POST /api/cv/update
app.post('/api/cv/update', verifyApiKey, async (req, res) => {
  try {
    const cvData = req.body;
    console.log('📥 Données reçues:', JSON.stringify(cvData, null, 2));
    
    const lastVersion = await get('SELECT MAX(version) as max_version FROM cv_versions');
    const newVersion = (lastVersion.max_version || 0) + 1;
    
    const result = await run(`
      INSERT INTO cv_data (
        full_name, title, contact, languages, expertise, 
        experience, projects, education, skills
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      cvData.full_name || 'Josué NGOYI',
      cvData.title || 'Développeur Full-Stack Senior',
      cvData.contact ? JSON.stringify(cvData.contact) : null,
      cvData.languages ? JSON.stringify(cvData.languages) : null,
      cvData.expertise ? JSON.stringify(cvData.expertise) : null,
      cvData.experience ? JSON.stringify(cvData.experience) : null,
      cvData.projects ? JSON.stringify(cvData.projects) : null,
      cvData.education ? JSON.stringify(cvData.education) : null,
      cvData.skills ? JSON.stringify(cvData.skills) : null
    ]);
    
    const cvDataId = result.lastID;
    
    await run(`
      INSERT INTO cv_versions (version, cv_data_id, changelog)
      VALUES (?, ?, ?)
    `, [newVersion, cvDataId, cvData.changelog || 'Version ' + newVersion]);
    
    res.json({ 
      success: true, 
      message: 'CV mis à jour - Version ' + newVersion,
      version: newVersion,
      id: cvDataId
    });
  } catch (error) {
    console.error('❌ Erreur:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// Page principale
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// Page admin
app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/admin.html'));
});

app.listen(PORT, () => {
  console.log('🚀 Serveur demarre sur http://localhost:' + PORT);
});
