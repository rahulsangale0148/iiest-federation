const express = require('express');
const cors = require('cors');
const Task = require('./models');

const app = express();
app.use(cors());
app.use(express.json());

const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

app.get('/api/tasks', async (req, res) => {
  try {
    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.max(parseInt(req.query.limit) || 20, 1);
    const search = (req.query.search || '').trim();
    const filter = search ? { $or: ['assignedTo', 'status', 'priority', 'description']
      .map(f => ({ [f]: new RegExp(esc(search), 'i') })) } : {};
    const [tasks, total] = await Promise.all([
      Task.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
      Task.countDocuments(filter)
    ]);
    res.json({ tasks, total });
  } catch (e) { res.status(500).json({ message: e.message }); }
});

app.post('/api/tasks', async (req, res) => {
  try { res.status(201).json(await Task.create(req.body)); }
  catch (e) { res.status(400).json({ message: e.message }); }
});

app.put('/api/tasks/:id', async (req, res) => {
  try {
    const t = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!t) return res.status(404).json({ message: 'Task not found' });
    res.json(t);
  } catch (e) { res.status(400).json({ message: e.message }); }
});

app.delete('/api/tasks/:id', async (req, res) => {
  try {
    const t = await Task.findByIdAndDelete(req.params.id);
    if (!t) return res.status(404).json({ message: 'Task not found' });
    res.json({ message: 'Deleted' });
  } catch (e) { res.status(400).json({ message: e.message }); }
});

module.exports = app;
