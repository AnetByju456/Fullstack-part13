const jwt = require("jsonwebtoken");
const { SECRET } = require("../util/config");
const { User, Session } = require("../models");

const tokenExtractor = (req, res, next) => {
  const authorization = req.get("authorization");

  if (authorization && authorization.startsWith("Bearer ")) {
    req.token = authorization.replace("Bearer ", "");
  }

  next();
};

const userExtractor = async (req, res, next) => {
  if (!req.token) {
    return res.status(401).json({ error: "token missing" });
  }

  let decodedToken;

  try {
    decodedToken = jwt.verify(req.token, SECRET);
  } catch (error) {
    if (
      error.name === "JsonWebTokenError" ||
      error.name === "TokenExpiredError" ||
      error.name === "NotBeforeError"
    ) {
      return res.status(401).json({ error: "invalid token" });
    }

    return next(error);
  }

  if (!decodedToken.id) {
    return res.status(401).json({ error: "invalid token" });
  }

  try {
    const session = await Session.findOne({
      where: { token: req.token },
    });

    if (!session) {
      return res.status(401).json({
        error: "session expired or invalid",
      });
    }

    const user = await User.findByPk(decodedToken.id);

    if (!user) {
      return res.status(401).json({ error: "user not found" });
    }

    if (session.userId !== user.id) {
      return res.status(401).json({ error: "invalid session" });
    }

    if (user.disabled) {
      return res.status(403).json({
        error: "account is disabled",
      });
    }

    req.user = user;
    next();
  } catch (error) {
    next(error);
  }
};

module.exports = { tokenExtractor, userExtractor };
