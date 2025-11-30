const { Router } = require("express");
const router = Router();
const verifyToken = require("../middleware/authMiddleware.js");
const verifyAuthorRole = require("../middleware/verifyAuthorRole.js");

const articlesController = require("../controllers/articlesController.js");
const commentsController = require("../controllers/commentsController.js");

router.get("/", articlesController.handleReturnAllArticlesPublished);
router.get("/admin", verifyToken, verifyAuthorRole, articlesController.handleReturnAllArticles);
router.get("/:articleId", articlesController.handleReturnArticleIndividual);
router.get("/:articleId/comments", articlesController.handleReturnCommentsArticleIndividual);

router.post("/:articleId/comments", verifyToken, commentsController.handleCreateComment);

router.post("/new", verifyToken, verifyAuthorRole, articlesController.handleCreateArticle);
router.get("/:articleId/admin", verifyToken, verifyAuthorRole, articlesController.handleReturnArticleIndividualAdmin);
router.put("/:articleId/edit", verifyToken, verifyAuthorRole, articlesController.handleEditArticle);
router.put("/:articleId/publish", verifyToken, verifyAuthorRole, articlesController.handlePublishArticle);
router.put("/:articleId/unpublish", verifyToken, verifyAuthorRole, articlesController.handleUnpublishArticle);
router.delete("/:articleId/delete", verifyToken, verifyAuthorRole, articlesController.handleDeleteArticle);

module.exports = router;
