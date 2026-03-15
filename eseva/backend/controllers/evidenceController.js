const db = require('../config/db');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Ensure uploads folder exists
const uploadDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, unique + path.extname(file.originalname));
  },
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif|pdf|mp4|mov|avi|mkv/;
  const extOk = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimeOk = allowedTypes.test(file.mimetype);
  if (extOk || mimeOk) cb(null, true);
  else cb(new Error('Only images, PDFs and videos are allowed.'));
};

const upload = multer({
  storage,
  limits: { fileSize: 20 * 1024 * 1024 }, // 20MB
  fileFilter,
});

const uploadEvidence = async (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file uploaded.' });

  const { complaint_id, description } = req.body;
  if (!complaint_id) return res.status(400).json({ message: 'complaint_id is required.' });

  const uploaded_by = req.user.id;

  try {
    // Check complaint exists
    const [comp] = await db.query('SELECT id FROM complaints WHERE id = ?', [complaint_id]);
    if (comp.length === 0) return res.status(404).json({ message: 'Complaint not found.' });

    await db.query(
      'INSERT INTO evidence (complaint_id, uploaded_by, file_name, file_path, file_type, description) VALUES (?, ?, ?, ?, ?, ?)',
      [complaint_id, uploaded_by, req.file.originalname, req.file.filename, req.file.mimetype, description || null]
    );
    res.status(201).json({ message: 'Evidence uploaded successfully.', filename: req.file.filename });
  } catch (err) {
    console.error('Upload evidence error:', err);
    res.status(500).json({ message: 'Error uploading evidence.', error: err.message });
  }
};

const getEvidence = async (req, res) => {
  const { complaint_id } = req.params;
  try {
    const [rows] = await db.query(
      `SELECT e.*, u.name AS uploaded_by_name
       FROM evidence e
       JOIN users u ON e.uploaded_by = u.id
       WHERE e.complaint_id = ?
       ORDER BY e.created_at DESC`,
      [complaint_id]
    );
    res.json(rows);
  } catch (err) {
    console.error('Get evidence error:', err);
    res.status(500).json({ message: 'Error fetching evidence.', error: err.message });
  }
};

module.exports = { upload, uploadEvidence, getEvidence };
