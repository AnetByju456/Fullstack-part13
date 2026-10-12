const jwt = require("jsonwebtoken");
const { SECRET } = require("../util/config");
const { User } = require("../models");

const tokenExtractor = (req, res, next) => {
  const authorization = req.get("authorization");

  if (authorization && authorization.startsWith("Bearer ")) {
    req.token = authorization.replace("Bearer ", "");
  }

  next();
};

const userExtractor = async (req, res, next) => {
  try {
    if (!req.token) {
      return res.status(401).json({ error: "token missing" });
    }

    const decodedToken = jwt.verify(req.token, SECRET);

    if (!decodedToken.id) {
      return res.status(401).json({ error: "invalid token" });
    }

    req.user = await User.findByPk(decodedToken.id);

    if (!req.user) {
      return res.status(401).json({ error: "user not found" });
    }

    next();
  } catch (error) {
    next(error);
  }
};

module.exports = { tokenExtractor, userExtractor };
