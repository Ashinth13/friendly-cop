const db = require('../config/db');

const submitTip = async (req, res) => {
  const { title, description, category, location, is_anonymous } = req.body;

  if (!title || !description) {
    return res.status(400).json({ message: 'Title and description are required.' });
  }

  // If anonymous is false and user is logged in, attach their ID
  const submitted_by = (is_anonymous === false || is_anonymous === 'false') && req.user
    ? req.user.id
    : null;

  try {
    await db.query(
      'INSERT INTO tips (title, description, category, location, is_anonymous, submitted_by) VALUES (?, ?, ?, ?, ?, ?)',
      [title, description, category || null, location || null, submitted_by ? false : true, submitted_by]
    );
    res.status(201).json({ message: 'Tip submitted successfully.' });
  } catch (err) {
    console.error('Submit tip error:', err);
    res.status(500).json({ message: 'Error submitting tip.', error: err.message });
  }
};

const getAllTips = async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT t.*, u.name AS submitter_name
       FROM tips t
       LEFT JOIN users u ON t.submitted_by = u.id
       ORDER BY t.created_at DESC`
    );
    res.json(rows);
  } catch (err) {
    console.error('Get tips error:', err);
    res.status(500).json({ message: 'Error fetching tips.', error: err.message });
  }
};

const updateTipStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const validStatuses = ['new', 'reviewed', 'acted_upon'];
  if (!validStatuses.includes(status)) {
    return res.status(400).json({ message: 'Invalid status.' });
  }

  try {
    await db.query('UPDATE tips SET status = ? WHERE id = ?', [status, id]);
    res.json({ message: 'Tip status updated.' });
  } catch (err) {
    res.status(500).json({ message: 'Error updating tip.', error: err.message });
  }
};

module.exports = { submitTip, getAllTips, updateTipStatus };
