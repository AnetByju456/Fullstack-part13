const express = require("express");
const Blog = require("./models/blog");
const sequelize = require("./util/db");

const app = express();

app.use(express.json());

app.get("/api/blogs", async (req, res, next) => {
  try {
    const blogs = await Blog.findAll();
    res.json(blogs);
  } catch (error) {
    next(error);
  }
});

app.post("/api/blogs", async (req, res, next) => {
  try {
    const blog = await Blog.create(req.body);
    res.status(201).json(blog);
  } catch (error) {
    next(error);
  }
});

app.delete("/api/blogs/:id", async (req, res, next) => {
  try {
    const blog = await Blog.findByPk(req.params.id);

    if (!blog) {
      return res.status(404).end();
    }

    await blog.destroy();
    res.status(204).end();
  } catch (error) {
    next(error);
  }
});

app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({ error: "Internal server error" });
});

const PORT = process.env.PORT || 3001;

const start = async () => {
  try {
    await sequelize.authenticate();
    console.log("Database connection established");

    await Blog.sync();
    console.log("Blog model synchronized");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Unable to start application:", error.message);
    process.exit(1);
  }
};

start();
