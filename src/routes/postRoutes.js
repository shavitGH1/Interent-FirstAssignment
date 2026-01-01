const express = require('express');
const {
  createPost,
  getPosts,
  getPostById,
  updatePost,
} = require('../controllers/postController');

const router = express.Router();

router.post('/', createPost);
router.get('/', getPosts);
router.get('/:post_id', getPostById);
router.put('/:post_id', updatePost);

module.exports = router;
