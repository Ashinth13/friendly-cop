const db = require('../config/db');

const sendSOS = async (req, res) => {
  const { latitude, longitude, address, message } = req.body;
  const user_id = req.user.id;

  try {
    const [result] = await db.query(
      'INSERT INTO sos_alerts (user_id, latitude, longitude, address, message) VALUES (?, ?, ?, ?, ?)',
      [user_id, latitude || null, longitude || null, address || null, message || 'Emergency SOS Alert!']
    );
    res.status(201).json({ message: 'SOS alert sent successfully!', id: result.insertId });
  } catch (err) {
    console.error('SOS error:', err);
    res.status(500).json({ message: 'Error sending SOS alert.', error: err.message });
  }
};

const getAllSOS = async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT s.*, u.name AS citizen_name, u.phone AS citizen_phone, r.name AS responder_name
       FROM sos_alerts s
       JOIN users u ON s.user_id = u.id
       LEFT JOIN users r ON s.responded_by = r.id
       ORDER BY s.created_at DESC`
    );
    res.json(rows);
  } catch (err) {
    console.error('Get SOS error:', err);
    res.status(500).json({ message: 'Error fetching SOS alerts.', error: err.message });
  }
};

const respondSOS = async (req, res) => {
  const { id } = req.params;
  try {
    const [existing] = await db.query('SELECT id FROM sos_alerts WHERE id = ?', [id]);
    if (existing.length === 0) return res.status(404).json({ message: 'SOS alert not found.' });

    await db.query(
      'UPDATE sos_alerts SET status = ?, responded_by = ? WHERE id = ?',
      ['responded', req.user.id, id]
    );
    res.json({ message: 'SOS marked as responded.' });
  } catch (err) {
    console.error('Respond SOS error:', err);
    res.status(500).json({ message: 'Error responding to SOS.', error: err.message });
  }
};

const resolveSOS = async (req, res) => {
  const { id } = req.params;
  try {
    await db.query('UPDATE sos_alerts SET status = ? WHERE id = ?', ['resolved', id]);
    res.json({ message: 'SOS marked as resolved.' });
  } catch (err) {
    res.status(500).json({ message: 'Error resolving SOS.', error: err.message });
  }
};

module.exports = { sendSOS, getAllSOS, respondSOS, resolveSOS };
