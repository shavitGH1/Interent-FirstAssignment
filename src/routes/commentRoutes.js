const express = require('express');
const {
  createComment,
  getCommentById,
  updateComment,
  deleteComment,
  getComments,
} = require('../controllers/commentController');

const router = express.Router();

router.post('/', createComment);
router.get('/', getComments);
router.get('/:comment_id', getCommentById);
router.put('/:comment_id', updateComment);
router.delete('/:comment_id', deleteComment);

module.exports = router;
