const Post = require('../models/Post');

const parseIntOrNull = (value) => {
  const parsed = parseInt(value, 10);
  return Number.isNaN(parsed) ? null : parsed;
};

exports.createPost = async (req, res) => {
  const { content, sender_id: senderId } = req.body || {};
  const sender = parseIntOrNull(senderId);

  if (!content || sender === null) {
    return res.status(400).json({ error: 'content and sender_id are required' });
  }

  try {
    const post = await Post.create({ content, sender_id: sender });
    return res.status(201).json(post);
  } catch (err) {
    return res.status(500).json({ error: 'failed to create post', detail: err.message });
  }
};

exports.getPosts = async (req, res) => {
  const { sender } = req.query;
  const filter = {};

  if (sender !== undefined) {
    const senderId = parseIntOrNull(sender);
    if (senderId === null) {
      return res.status(400).json({ error: 'sender must be an integer' });
    }
    filter.sender_id = senderId;
  }

  try {
    const results = await Post.find(filter).lean();
    return res.json(results);
  } catch (err) {
    return res.status(500).json({ error: 'failed to fetch posts', detail: err.message });
  }
};

exports.getPostById = async (req, res) => {
  const postId = req.params.post_id;

  try {
    const post = await Post.findById(postId).lean();
    if (!post) {
      return res.status(404).json({ error: 'post not found' });
    }
    return res.json(post);
  } catch (err) {
    return res.status(500).json({ error: 'failed to fetch post', detail: err.message });
  }
};

exports.updatePost = async (req, res) => {
  const postId = req.params.post_id;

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

  try {
    const updated = await Post.findByIdAndUpdate(postId, updates, {
      new: true,
      runValidators: true,
    }).lean();

    if (!updated) {
      return res.status(404).json({ error: 'post not found' });
    }

    return res.json(updated);
  } catch (err) {
    return res.status(500).json({ error: 'failed to update post', detail: err.message });
  }
};
