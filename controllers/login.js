const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const express = require("express");
const { User, Session } = require("../models");
const { SECRET } = require("../util/config");

const router = express.Router();

router.post("/", async (req, res, next) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({
      where: { username },
    });

    const passwordCorrect = user
      ? await bcrypt.compare(password, user.passwordHash)
      : false;

    if (!user || !passwordCorrect) {
      return res.status(401).json({
        error: "invalid username or password",
      });
    }

    if (user.disabled) {
      return res.status(403).json({
        error: "account is disabled",
      });
    }

    const userForToken = {
      username: user.username,
      id: user.id,
    };

    const token = jwt.sign(userForToken, SECRET);

    await Session.create({
      token,
      userId: user.id,
    });

    res.status(200).json({
      token,
      username: user.username,
      name: user.name,
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
