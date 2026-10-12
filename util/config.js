require("dotenv").config();

module.exports = {
  PGHOST: process.env.PGHOST,
  PGPORT: process.env.PGPORT,
  PGDATABASE: process.env.PGDATABASE,
  PGUSER: process.env.PGUSER,
  PGPASSWORD: process.env.PGPASSWORD,
  PORT: process.env.PORT || 3001,
  SECRET: process.env.SECRET,
};
