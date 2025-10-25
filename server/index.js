const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const TodoModel = require('./Models/Todo');

const app = express();
app.use(cors());
app.use(express.json());

// POST /add - log body, validate, create and return proper status
app.post('/add', (req, res) => {
  console.log('POST /add body:', req.body);
  const { task } = req.body;
  if (!task || !task.trim()) {
    return res.status(400).json({ error: 'task is required' });
  }

  TodoModel.create({ task: task.trim() })
    .then(result => res.status(201).json(result))
    .catch(err => {
      console.error('Create error:', err);
      res.status(500).json({ error: err.message || 'Server error' });
    });
});

// Connect with simple logging
mongoose.connect('mongodb://127.0.0.1:27017/test')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

app.get('/get', (req, res) => {
  TodoModel.find()
    .then(result => res.json(result))
    .catch(err => {
      console.error('GET /get error:', err);
      res.status(500).json({ error: err.message });
    });
});

app.patch('/mark/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const todo = await TodoModel.findById(id);
    if (!todo) return res.status(404).json({ error: 'Todo not found' });

    todo.done = !todo.done;        // toggle done
    await todo.save();

    res.json(todo);
  } catch (err) {
    console.error('PATCH /mark error:', err);
    res.status(500).json({ error: err.message });
  }
});

app.delete('/delete/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const removed = await TodoModel.findByIdAndDelete(id);
    if (!removed) return res.status(404).json({ error: 'Todo not found' });

    res.json({ message: 'Deleted', id });
  } catch (err) {
    console.error('DELETE /delete error:', err);
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});