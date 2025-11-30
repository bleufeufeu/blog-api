require("dotenv").config();

const express = require("express");
const cors = require("cors");

const articlesRouter = require("./routes/articlesRouter");
const commentsRouter = require("./routes/commentsRouter");
const usersRouter = require("./routes/usersRouter");
const loginRouter = require("./routes/loginRouter");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/articles", articlesRouter);
app.use("/comments", commentsRouter);
app.use("/users", usersRouter);
app.use("/login", loginRouter);

app.listen(3000, () => console.log("app listening on port 3000!"));
