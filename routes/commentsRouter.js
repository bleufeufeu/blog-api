const { Router } = require("express");
const router = Router();
const verifyToken = require("../middleware/authMiddleware.js");
const verifyAuthorRole = require("../middleware/verifyAuthorRole.js");

const commentsController = require("../controllers/commentsController.js");

router.get("/", verifyToken, verifyAuthorRole, commentsController.handleReturnAllComments);
router.delete("/:commentId/delete", verifyToken, verifyAuthorRole, commentsController.handleDeleteComment);

module.exports = router;
