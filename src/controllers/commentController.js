const Comment = require('../models/Comment');
const Post = require('../models/Post');

const parseIntOrNull = (value) => {
  const parsed = parseInt(value, 10);
  return Number.isNaN(parsed) ? null : parsed;
};

exports.createComment = async (req, res) => {
  const { content, sender_id: senderId, post_id: postIdRaw } = req.body || {};
  const sender = parseIntOrNull(senderId);

  if (!content || sender === null || !postIdRaw) {
    return res.status(400).json({ error: 'content, sender_id, and post_id are required' });
  }

  try {
    const post = await Post.findById(postIdRaw).lean();
    if (!post) {
      return res.status(404).json({ error: 'post not found for post_id' });
    }

    const comment = await Comment.create({
      content,
      sender_id: sender,
      post_id: postIdRaw,
    });

    return res.status(201).json(comment);
  } catch (err) {
    return res.status(500).json({ error: 'failed to create comment', detail: err.message });
  }
};

exports.getCommentById = async (req, res) => {
  const commentId = req.params.comment_id;

  try {
    const comment = await Comment.findById(commentId).lean();
    if (!comment) {
      return res.status(404).json({ error: 'comment not found' });
    }
    return res.json(comment);
  } catch (err) {
    return res.status(500).json({ error: 'failed to fetch comment', detail: err.message });
  }
};

exports.updateComment = async (req, res) => {
  const commentId = req.params.comment_id;

  try {
    const updates = {};

    if (req.body && Object.prototype.hasOwnProperty.call(req.body, 'content')) {
      updates.content = req.body.content;
    }

    if (req.body && Object.prototype.hasOwnProperty.call(req.body, 'sender_id')) {
      const sender = parseIntOrNull(req.body.sender_id);
      if (sender === null) {
        return res.status(400).json({ error: 'sender_id must be an integer when provided' });
      }
      updates.sender_id = sender;
    }

    if (req.body && Object.prototype.hasOwnProperty.call(req.body, 'post_id')) {
      if (!req.body.post_id) {
        return res.status(400).json({ error: 'post_id must be provided' });
      }
      const post = await Post.findById(req.body.post_id).lean();
      if (!post) {
        return res.status(404).json({ error: 'post not found for post_id' });
      }
      updates.post_id = req.body.post_id;
    }

    const updated = await Comment.findByIdAndUpdate(commentId, updates, {
      new: true,
      runValidators: true,
    }).lean();

    if (!updated) {
      return res.status(404).json({ error: 'comment not found' });
    }

    return res.json(updated);
  } catch (err) {
    return res.status(500).json({ error: 'failed to update comment', detail: err.message });
  }
};

exports.deleteComment = async (req, res) => {
  const commentId = req.params.comment_id;

  try {
    const deleted = await Comment.findByIdAndDelete(commentId).lean();
    if (!deleted) {
      return res.status(404).json({ error: 'comment not found' });
    }
    return res.json(deleted);
  } catch (err) {
    return res.status(500).json({ error: 'failed to delete comment', detail: err.message });
  }
};

exports.getComments = async (req, res) => {
  const { post } = req.query;
  const filter = {};

  if (post !== undefined) {
    filter.post_id = post;
  }

  try {
    const results = await Comment.find(filter).lean();
    return res.json(results);
  } catch (err) {
    return res.status(500).json({ error: 'failed to fetch comments', detail: err.message });
  }
};
