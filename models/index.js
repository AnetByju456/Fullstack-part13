const Blog = require("./blog");
const User = require("./user");

User.hasMany(Blog);
Blog.belongsTo(User);

const syncModels = async () => {
  await User.sync();
  await Blog.sync();
};

module.exports = {
  Blog,
  User,
  syncModels,
};
