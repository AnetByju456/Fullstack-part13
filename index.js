const express = require("express");
const app = express();

const { PORT } = require("./util/config");
const { connectToDatabase } = require("./util/db");
const { Blog, User, ReadingList, Session } = require("./models");
const blogsRouter = require("./controllers/blogs");
const usersRouter = require("./controllers/users");
const loginRouter = require("./controllers/login");
const logoutRouter = require("./controllers/logout");
const authorsRouter = require("./controllers/authors");
const readingListsRouter = require("./controllers/readingLists");

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).send("OK");
});

app.post("/api/reset", async (req, res, next) => {
  try {
    await Session.destroy({ where: {} });
    await ReadingList.destroy({ where: {} });
    await Blog.destroy({ where: {} });
    await User.destroy({ where: {} });

    res.status(204).end();
  } catch (error) {
    next(error);
  }
});

app.use("/api/users", usersRouter);

app.use("/api/blogs", blogsRouter);

app.use("/api/login", loginRouter);

app.use("/api/logout", logoutRouter);

app.use("/api/authors", authorsRouter);

app.use("/api/readinglists", readingListsRouter);

app.use((error, req, res, next) => {
  console.error(error);

  if (
    error.name === "SequelizeValidationError" ||
    error.name === "SequelizeUniqueConstraintError" ||
    error.name === "SequelizeDatabaseError"
  ) {
    return res.status(400).json({
      error: error.errors
        ? error.errors.map((item) => item.message)
        : [error.message],
    });
  }

  return res.status(500).json({
    error: "Internal server error",
  });
});

const start = async () => {
  await connectToDatabase();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

start();
