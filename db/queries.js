const prisma = require("./prisma");

async function createUser(username, password, firstname, lastname) {
  try {
    const user = await prisma.user.create({
      data: {
        username: username,
        password: password,
        firstname: firstname,
        lastname: lastname,
      },
    });
    return user;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

async function createArticle(title, content, userId) {
  try {
    const article = await prisma.article.create({
      data: {
        title: title,
        content: content,
        userId: userId
      },
    });
    return article;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

async function createComment(content, userId, articleId) {
  try {
    const comment = await prisma.comment.create({
      data: {
        content: content,
        userId: userId,
        articleId: articleId
      },
    });
    return comment;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

async function returnUserByUsername(username) {
  try {
    const user = await prisma.user.findUnique({
      where: {
        username: username,
      },
    });
    return user;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

async function returnUserById(id) {
  try {
    const user = await prisma.user.findUnique({
      where: {
        id: id,
      },
    });
    return user;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

async function returnAllArticlesPublished() {
  try {
    const result = await prisma.article.findMany({
      where: {
        isPublished: true,
      },
      include: {
        User: {
          select: {
            username: true
          }
        }
      },
      orderBy: {
        publishedat: "desc"
      }
    });
    return result;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

async function returnAllArticles() {
  try {
    const result = await prisma.article.findMany({
      orderBy: { publishedat: "desc" },
      include: {
        User: {
          select: {
            username: true
          }
        }
      },
    });
    return result;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

async function returnAllComments() {
  try {
    const result = await prisma.comment.findMany({
      orderBy: { publishedat: "desc" },
      include: {
        User: {
          select: {
            username: true
          }
        },
        Article: {
          select: {
            title: true
          }
        }
      },
      
    });
    return result;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

async function returnArticleById(articleId) {
  try {
    const result = await prisma.article.findUnique({
      where: {
        id: articleId,
      },
      include: {
        User: {
          select: {
            username: true
          }
        }
      }
    });
    return result;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

async function returnCommentById(commentId) {
  try {
    const result = await prisma.comment.findUnique({
      where: {
        id: commentId,
      },
      include: {
        User: {
          select: {
            username: true
          }
        }
      }
    });
    return result;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

async function returnCommentsByArticle(articleId) {
  try {
    const result = await prisma.comment.findMany({
      where: {
        articleId: articleId,
      },
      include: {
        User: {
          select: {
            username: true
          }
        }
      },
      orderBy: { publishedat: "desc" },
    });
    return result;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

async function updateUserRole(userId) {
  try {
    const result = await prisma.user.update({
      where: {
        id: userId,
      },
      data: {
        isAuthor: true,
      }
    });
    return result;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

async function updateEditArticle(articleId, title, content) {
  try {
    const result = await prisma.article.update({
      where: {
        id: articleId,
      },
      data: {
        title: title,
        content: content,
      }
    });
    return result;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

async function updatePublishArticle(articleId) {
  try {
    const result = await prisma.article.update({
      where: {
        id: articleId,
      },
      data: {
        isPublished: true,
      }
    });
    return result;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

async function updateUnpublishArticle(articleId) {
  try {
    const result = await prisma.article.update({
      where: {
        id: articleId,
      },
      data: {
        isPublished: false,
      }
    });
    return result;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

async function deleteArticle(articleId) {
  try {
    const result = await prisma.article.delete({
      where: {
        id: articleId,
      },
    });
    return result;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

async function deleteComment(commentId) {
  try {
    const result = await prisma.comment.delete({
      where: {
        id: commentId,
      },
    });
    return result;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

module.exports = {
    createUser,
    createArticle,
    createComment,
    returnUserByUsername,
    returnUserById,
    returnAllArticlesPublished,
    returnAllArticles,
    returnAllComments,
    returnArticleById,
    returnCommentById,
    returnCommentsByArticle,
    updateUserRole,
    updateEditArticle,
    updatePublishArticle,
    updateUnpublishArticle,
    deleteArticle,
    deleteComment,
};
