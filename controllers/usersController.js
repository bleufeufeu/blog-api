const db = require("../db/queries");
const { validationResult } = require("express-validator");
const bcrypt = require("bcryptjs");

async function handleCreateUser(req, res) {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });
  }

  try {
    const hashedPassword = await bcrypt.hash(req.body.password, 10);

    await db.createUser(
      req.body.username,
      hashedPassword,
      req.body.firstname,
      req.body.lastname,
    );
    
    return res.status(201).json({
        message: "User created successfully"
    });

  } catch (error) {
    return res.status(500).json({ error: error.message })
  }
}

async function handleReturnMyUserDetails(req, res) {
  try {
    if (!req.user) {
      return res.status(403).json({ error: "Forbidden" });
    }

    const userDetails = await db.returnUserById(req.user.id);
    
    return res.status(200).json({ username: userDetails.username, firstname: userDetails.firstname, lastname: userDetails.lastname, isAuthor: userDetails.isAuthor })
  } catch (error) {
    return res.status(500).json({ error: error.message })
  }
}

async function handleUpdateUserRole(req, res) {
  try {
    if (!req.user) {
      return res.status(403).json({ error: "Forbidden" });
    }

    const code = process.env.DATABASE_AUTHOR_SECRETKEY;

    if (req.body.secretcode !== code) {
      return res.status(401).json({ error: "Invalid code"});
    }

    const newAuthor = await db.updateUserRole(req.user.id);
    return res.status(201).json({ 
      message: `${req.user.username} is now an author`,
      user: newAuthor
    });

  } catch (error) {
    return res.status(500).json({ error: error.message })
  }
}

module.exports = {
  handleCreateUser,
  handleReturnMyUserDetails,
  handleUpdateUserRole
};
