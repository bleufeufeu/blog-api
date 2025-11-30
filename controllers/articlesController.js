const db = require("../db/queries");

async function handleCreateArticle(req, res) {
  try {
    if (!req.body.title) {
      return res.status(422).json("Article has no title");
    }

    const newArticle = await db.createArticle(req.body.title, req.body.content, req.user.id);

    return res.status(201).json(newArticle);
    
  } catch (error) {
    return res.status(500).json({ error: error.message })
  }
}

async function handleReturnAllArticlesPublished(req, res) {
  try {
    const articles = await db.returnAllArticlesPublished();
    return res.status(200).json(articles);
    
  } catch (error) {
    return res.status(500).json({ error: error.message })
  }
}

async function handleReturnAllArticles(req, res) {
  try {
    const articles = await db.returnAllArticles();
    return res.status(200).json(articles);
    
  } catch (error) {
    return res.status(500).json({ error: error.message })
  }
}

async function handleReturnArticleIndividual(req, res) {
  const { articleId } = req.params;
  const article = await db.returnArticleById(articleId);
 
  if (!article) {
    return res.status(404).json({ error: "Article not found"});
  }

  if (!article.isPublished) {
    return res.status(403).json({ error: "Access forbidden"});
  }

  try {
    return res.status(200).json(article);
    
  } catch (error) {
    return res.status(500).json({ error: error.message })
  }
}

async function handleReturnArticleIndividualAdmin(req, res) {
  const { articleId } = req.params;
  const article = await db.returnArticleById(articleId);
 
  if (!article) {
    return res.status(404).json({ error: "Article not found"});
  }

  try {
    return res.status(200).json(article);
    
  } catch (error) {
    return res.status(500).json({ error: error.message })
  }
}

async function handleReturnCommentsArticleIndividual(req, res) {
  const { articleId } = req.params;
  const article = await db.returnArticleById(articleId);
 
  if (!article) {
    return res.status(404).json({ error: "Article not found"});
  }

  if (!article.isPublished) {
    return res.status(403).json({ error: "Access forbidden"});
  }

  const comments = await db.returnCommentsByArticle(articleId);

  try {
    return res.status(200).json(comments);
    
  } catch (error) {
    return res.status(500).json({ error: error.message })
  }
}

async function handleEditArticle(req, res) {
  const { articleId } = req.params;
  const article = await db.returnArticleById(articleId);

  if (!article) {
    return res.status(404).json({ error: "Article not found"});
  }

  try {
    const editedArticle = await db.updateEditArticle(article.id, req.body.title, req.body.content);
    return res.status(200).json(editedArticle);
  } catch (error) {
    return res.status(500).json({ error: error.message })
  }
}

async function handlePublishArticle(req, res) {
  const { articleId } = req.params;
  const article = await db.returnArticleById(articleId);

  if (!article) {
    return res.status(404).json({ error: "Article not found"});
  }

  try {
    const publishedArticle = await db.updatePublishArticle(article.id);
    return res.status(200).json(publishedArticle);
  } catch (error) {
    return res.status(500).json({ error: error.message })
  }
}

async function handleUnpublishArticle(req, res) {
  const { articleId } = req.params;
  const article = await db.returnArticleById(articleId);

  if (!article) {
    return res.status(404).json({ error: "Article not found"});
  }

  try {
    const unpublishedArticle = await db.updateUnpublishArticle(article.id);
    return res.status(200).json(unpublishedArticle);
  } catch (error) {
    return res.status(500).json({ error: error.message })
  }
}

async function handleDeleteArticle(req, res) {
    const { articleId } = req.params;
    const article = await db.returnArticleById(articleId);

    if (!article) {
        return res.status(404).json({ error: "Article not found"});
    }

    try {
        const deletedArticle = await db.deleteArticle(article.id);

        return res.status(200).json(deletedArticle);
        
    } catch (error) {
        return res.status(500).json({ error: error.message })
    }
}

module.exports = {
  handleCreateArticle,
  handleReturnAllArticlesPublished,
  handleReturnAllArticles,
  handleReturnArticleIndividual,
  handleReturnArticleIndividualAdmin,
  handleReturnCommentsArticleIndividual,
  handleEditArticle,
  handlePublishArticle,
  handleUnpublishArticle,
  handleDeleteArticle,
};
