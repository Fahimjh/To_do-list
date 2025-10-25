const mongoose = require('mongoose');

const TodoSchema = new mongoose.Schema({
  task: { type: String, required: true },
  done: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

// Export a model named 'Todo' and explicitly use the 'todos' collection
module.exports = mongoose.model('Todo', TodoSchema, 'todos');