const router = require("express").Router();
const { Session } = require("../models");
const { tokenExtractor } = require("./middleware");

router.delete("/", tokenExtractor, async (req, res, next) => {
  try {
    if (!req.token) {
      return res.status(401).json({ error: "token missing" });
    }

    await Session.destroy({
      where: { token: req.token },
    });

    res.status(204).end();
  } catch (error) {
    next(error);
  }
});

module.exports = router;
