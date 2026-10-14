const router = require("express").Router();
const { Session } = require("../models");
const { tokenExtractor } = require("./middleware");

router.delete("/", tokenExtractor, async (req, res, next) => {
  try {
    if (!req.token) {
      return res.status(401).json({ error: "token missing" });
    }

    const session = await Session.findOne({
      where: { token: req.token },
    });

    if (!session) {
      return res.status(401).json({
        error: "invalid or expired session",
      });
    }

    await session.destroy();

    res.status(204).end();
  } catch (error) {
    next(error);
  }
});

module.exports = router;
