require("dotenv").config();

module.exports = {
  PGHOST: process.env.PGHOST,
  PGPORT: process.env.PGPORT,
  PGDATABASE: process.env.PGDATABASE,
  PGUSER: process.env.PGUSER,
  PGPASSWORD: process.env.PGPASSWORD,
  DATABASE_URL: process.env.DATABASE_URL,
  TEST_DATABASE_URL: process.env.TEST_DATABASE_URL,
  TESTING: process.env.TESTING === "true",
  PORT: process.env.PORT || 3001,
  SECRET: process.env.SECRET,
};
