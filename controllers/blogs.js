const router = require("express").Router();
const { Blog, User } = require("../models");
const { tokenExtractor, userExtractor } = require("./middleware");
const { Op } = require("sequelize");

router.get("/", async (req, res, next) => {
  try {
    const where = {};

    if (req.query.search) {
      where[Op.or] = [
        {
          title: {
            [Op.iLike]: `%${req.query.search}%`,
          },
        },
        {
          author: {
            [Op.iLike]: `%${req.query.search}%`,
          },
        },
      ];
    }

    const blogs = await Blog.findAll({
      where,
      order: [["likes", "DESC"]],
      include: {
        model: User,
        attributes: { exclude: ["passwordHash"] },
      },
    });

    res.json(blogs);
  } catch (error) {
    next(error);
  }
});

router.post("/", tokenExtractor, userExtractor, async (req, res, next) => {
  try {
    const blog = await Blog.create({
      ...req.body,
      userId: req.user.id,
    });

    res.status(201).json(blog);
  } catch (error) {
    next(error);
  }
});

const blogFinder = async (req, res, next) => {
  try {
    req.blog = await Blog.findByPk(req.params.id);

    if (!req.blog) {
      return res.status(404).end();
    }

    next();
  } catch (error) {
    next(error);
  }
};

router.get("/:id", blogFinder, (req, res) => {
  res.json(req.blog);
});

router.put("/:id", blogFinder, async (req, res, next) => {
  try {
    req.blog.likes = req.body.likes;
    await req.blog.save();
    res.json(req.blog);
  } catch (error) {
    next(error);
  }
});

router.delete(
  "/:id",
  tokenExtractor,
  userExtractor,
  blogFinder,
  async (req, res, next) => {
    try {
      if (req.blog.userId !== req.user.id) {
        return res.status(403).json({
          error: "only the owner can delete this blog",
        });
      }

      await req.blog.destroy();
      res.status(204).end();
    } catch (error) {
      next(error);
    }
  },
);

module.exports = router;
