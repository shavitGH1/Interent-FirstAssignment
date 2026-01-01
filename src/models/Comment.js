const mongoose = require('mongoose');

const CommentSchema = new mongoose.Schema(
  {
    content: { type: String, required: true },
    date: { type: Date, default: Date.now },
    sender_id: { type: Number, required: true, index: true },
    post_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Post', required: true, index: true },
  },
  { versionKey: false }
);

module.exports = mongoose.model('Comment', CommentSchema);
