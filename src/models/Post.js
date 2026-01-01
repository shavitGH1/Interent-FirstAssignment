const mongoose = require('mongoose');

const PostSchema = new mongoose.Schema(
  {
    content: { type: String, required: true },
    date: { type: Date, default: Date.now },
    sender_id: { type: Number, required: true, index: true },
  },
  { versionKey: false }
);

module.exports = mongoose.model('Post', PostSchema);
