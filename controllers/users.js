const router = require("express").Router();
const { User, Blog } = require("../models");
const bcrypt = require("bcrypt");
// GET /api/users
router.get("/", async (req, res, next) => {
  try {
    const users = await User.findAll({
      attributes: { exclude: ["passwordHash"] },
      include: {
        model: Blog,
      },
    });
    res.json(users);
  } catch (error) {
    next(error);
  }
});

// POST /api/users

router.post("/", async (req, res, next) => {
  try {
    const { name, username, password } = req.body;

    if (!password || password.length < 8) {
      return res.status(400).json({
        error: "Password must be at least 8 characters long",
      });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      username,
      passwordHash,
    });

    res.status(201).json(user);
  } catch (error) {
    next(error);
  }
});

// GET /api/users/:id

router.get("/:id", async (req, res, next) => {
  try {
    const user = await User.findByPk(req.params.id, {
      attributes: { exclude: ["passwordHash"] },
      include: [
        {
          model: Blog,
          as: "readingListBlogs",
          attributes: ["id", "url", "title", "author", "likes", "year"],
          through: {
            attributes: ["id", "read"],
          },
        },
      ],
    });

    if (!user) {
      return res.status(404).end();
    }

    const userData = user.toJSON();

    let readings = userData.readingListBlogs.map((blog) => {
      const readingList = blog.readingList;
      delete blog.readingList;

      return {
        ...blog,
        reading_list: {
          read: readingList.read,
          id: readingList.id,
        },
      };
    });

    if (req.query.read === "true") {
      readings = readings.filter((blog) => blog.reading_list.read === true);
    } else if (req.query.read === "false") {
      readings = readings.filter((blog) => blog.reading_list.read === false);
    }

    delete userData.readingListBlogs;

    res.json({
      ...userData,
      readings,
    });
  } catch (error) {
    next(error);
  }
});

// PUT /api/users/:username
router.put("/:username", async (req, res, next) => {
  try {
    const user = await User.findOne({
      where: { username: req.params.username },
    });

    if (!user) {
      return res.status(404).end();
    }

    user.name = req.body.name;
    await user.save();

    res.json(user);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
