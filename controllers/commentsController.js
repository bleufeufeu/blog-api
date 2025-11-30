const db = require("../db/queries");

async function handleCreateComment(req, res) {
    const { articleId } = req.params;
    const article = await db.returnArticleById(articleId);

    if (!article) {
        return res.status(404).json({ error: "Article not found"});
    }

    try {
        if (!req.body.content) {
            return res.status(422).json("Comment is empty");
        }

        const newComment = await db.createComment(req.body.content, req.user.id, article.id);

        return res.status(201).json(newComment);
        
    } catch (error) {
        return res.status(500).json({ error: error.message })
    }
}

async function handleReturnAllComments(req, res) {
  try {
    const comments = await db.returnAllComments();
    return res.status(201).json(comments);
    
  } catch (error) {
    return res.status(500).json({ error: error.message })
  }
}

async function handleDeleteComment(req, res) {
    const { commentId } = req.params;
    const comment = await db.returnCommentById(commentId);

    if (!comment) {
        return res.status(404).json({ error: "Comment not found"});
    }

    try {
        const deletedComment = await db.deleteComment(comment.id);

        return res.status(201).json(deletedComment);
        
    } catch (error) {
        return res.status(500).json({ error: error.message })
    }
}


module.exports = {
    handleCreateComment,
    handleReturnAllComments,
    handleDeleteComment
};
