const db = require('../config/db');

const fileComplaint = async (req, res) => {
  const { title, description, category, location } = req.body;
  const user_id = req.user.id;

  if (!title || !description) {
    return res.status(400).json({ message: 'Title and description are required.' });
  }

  try {
    const [result] = await db.query(
      'INSERT INTO complaints (user_id, title, description, category, location) VALUES (?, ?, ?, ?, ?)',
      [user_id, title, description, category || 'other', location || null]
    );
    res.status(201).json({ message: 'Complaint filed successfully.', id: result.insertId });
  } catch (err) {
    console.error('File complaint error:', err);
    res.status(500).json({ message: 'Error filing complaint.', error: err.message });
  }
};

const getMyComplaints = async (req, res) => {
  const user_id = req.user.id;
  try {
    const [rows] = await db.query(
      `SELECT c.*, u.name AS officer_name
       FROM complaints c
       LEFT JOIN users u ON c.assigned_officer_id = u.id
       WHERE c.user_id = ?
       ORDER BY c.created_at DESC`,
      [user_id]
    );
    res.json(rows);
  } catch (err) {
    console.error('Get my complaints error:', err);
    res.status(500).json({ message: 'Error fetching complaints.', error: err.message });
  }
};

const getAllComplaints = async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT c.*, u.name AS citizen_name, u.phone AS citizen_phone, o.name AS officer_name
       FROM complaints c
       JOIN users u ON c.user_id = u.id
       LEFT JOIN users o ON c.assigned_officer_id = o.id
       ORDER BY c.created_at DESC`
    );
    res.json(rows);
  } catch (err) {
    console.error('Get all complaints error:', err);
    res.status(500).json({ message: 'Error fetching complaints.', error: err.message });
  }
};

const updateComplaintStatus = async (req, res) => {
  const { id } = req.params;
  const { status, officer_notes, assigned_officer_id } = req.body;

  const validStatuses = ['pending', 'investigating', 'resolved', 'closed'];
  if (status && !validStatuses.includes(status)) {
    return res.status(400).json({ message: 'Invalid status value.' });
  }

  try {
    const [existing] = await db.query('SELECT id FROM complaints WHERE id = ?', [id]);
    if (existing.length === 0) return res.status(404).json({ message: 'Complaint not found.' });

    await db.query(
      'UPDATE complaints SET status = ?, officer_notes = ?, assigned_officer_id = ? WHERE id = ?',
      [status, officer_notes || null, assigned_officer_id || req.user.id, id]
    );
    res.json({ message: 'Complaint updated successfully.' });
  } catch (err) {
    console.error('Update complaint error:', err);
    res.status(500).json({ message: 'Error updating complaint.', error: err.message });
  }
};

const getComplaintById = async (req, res) => {
  const { id } = req.params;
  try {
    const [rows] = await db.query(
      `SELECT c.*, u.name AS citizen_name, u.phone AS citizen_phone, o.name AS officer_name
       FROM complaints c
       JOIN users u ON c.user_id = u.id
       LEFT JOIN users o ON c.assigned_officer_id = o.id
       WHERE c.id = ?`,
      [id]
    );
    if (rows.length === 0) return res.status(404).json({ message: 'Complaint not found.' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching complaint.', error: err.message });
  }
};

module.exports = { fileComplaint, getMyComplaints, getAllComplaints, updateComplaintStatus, getComplaintById };
