const db = require("../db/queries");

async function verifyAuthorRole(req, res, next) {
    try {
        const correctUserDetails = await db.returnUserById(req.user.id);

        if (!correctUserDetails.isAuthor) {
            return res.status(403).json({ error: "User is not author"});
        }
        next();
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
}

module.exports = verifyAuthorRole;