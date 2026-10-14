const router = require("express").Router();
const { User, Blog, ReadingList } = require("../models");
const { tokenExtractor, userExtractor } = require("./middleware");
router.post("/", async (req, res, next) => {
  try {
    const { userId, blogId } = req.body;

    if (
      !Number.isInteger(userId) ||
      !Number.isInteger(blogId) ||
      userId <= 0 ||
      blogId <= 0
    ) {
      return res.status(400).json({
        error: "userId and blogId must be valid positive integers",
      });
    }

    const user = await User.findByPk(userId);

    if (!user) {
      return res.status(400).json({
        error: `User with id ${userId} does not exist`,
      });
    }

    const blog = await Blog.findByPk(blogId);

    if (!blog) {
      return res.status(400).json({
        error: `Blog with id ${blogId} does not exist`,
      });
    }

    const reading = await ReadingList.create({
      userId,
      blogId,
    });

    res.status(201).json(reading);
  } catch (error) {
    next(error);
  }
});

router.put("/:id", tokenExtractor, userExtractor, async (req, res, next) => {
  try {
    const reading = await ReadingList.findByPk(req.params.id);

    if (!reading) {
      return res.status(404).json({
        error: "Reading list entry not found",
      });
    }

    if (reading.userId !== req.user.id) {
      return res.status(403).json({
        error: "You can only update your own reading list",
      });
    }

    reading.read = true;
    await reading.save();

    res.json(reading);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
